// server.js
// Simple Express server for eSewa donation flow + verification + SQLite donor list
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ========== CONFIG - change these before going live ==========
const ESEWA_MERCHANT_CODE = process.env.ESEWA_SCD || 'EPAYTEST'; // replace with your scd (merchant code)
const ESEWA_ENV = process.env.ESEWA_ENV || 'uat'; // 'uat' for testing, 'prod' for production
// production URL: https://esewa.com.np/epay/main  , UAT: https://uat.esewa.com.np/epay/main
const ESEWA_MAIN = ESEWA_ENV === 'prod' ? 'https://esewa.com.np/epay/main' : 'https://uat.esewa.com.np/epay/main';
const ESEWA_TRANSREC = ESEWA_ENV === 'prod' ? 'https://esewa.com.np/epay/transrec' : 'https://uat.esewa.com.np/epay/transrec';
// =============================================================

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // serve donor.html and static QR image

// ----- simple SQLite DB (file: donors.sqlite) -----
const db = new sqlite3.Database(path.join(__dirname, 'donors.sqlite'));
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS donations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pid TEXT UNIQUE,
    name TEXT,
    amount INTEGER,
    note TEXT,
    status TEXT,     -- 'pending' | 'complete' | 'failed'
    refId TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );`);
});

// Endpoint: return verified donors
app.get('/donors', (req, res) => {
  db.all(`SELECT name, amount, status, refId, created_at FROM donations WHERE status = 'complete' ORDER BY created_at DESC LIMIT 100`, [], (err, rows) => {
    if (err) return res.status(500).json([]);
    res.json(rows);
  });
});

// Endpoint: create payment — server creates pid and returns auto-submit form to eSewa
app.post('/create-payment', async (req, res) => {
  try {
    const amountRaw = parseFloat(req.body.amount || '0');
    if (!amountRaw || amountRaw <= 0) return res.status(400).send('Invalid amount');

    const pid = uuidv4(); // unique product/transaction id
    const name = (req.body.name || '').trim();
    const note = (req.body.note || '').trim();

    const amt = amountRaw.toFixed(2);             // amount charged (float)
    const txAmt = '0'; // tax
    const psc = '0'; // service charge
    const pdc = '0'; // discount
    const tAmt = (parseFloat(amt) + parseFloat(txAmt) + parseFloat(psc) + parseFloat(pdc)).toFixed(2);

    // save pending transaction to DB
    db.run(`INSERT INTO donations (pid, name, amount, note, status) VALUES (?, ?, ?, ?, 'pending')`,
      [pid, name, Math.round(parseFloat(amt)), note], (err) => {
        if (err) console.error('DB insert error:', err);
      });

    // After saving, respond with an HTML form that auto submits to eSewa (POST)
    // eSewa expects: tAmt, amt, txAmt, psc, pdc, scd, pid, su, fu
    const successUrl = `${req.protocol}://${req.get('host')}/esewa/success`; // eSewa redirects here on success
    const failureUrl = `${req.protocol}://${req.get('host')}/esewa/failure`;  // eSewa redirects here on failure

    const html = `
      <html><body>
      <form id="esewaForm" method="POST" action="${ESEWA_MAIN}">
        <input type="hidden" name="tAmt" value="${tAmt}" />
        <input type="hidden" name="amt" value="${amt}" />
        <input type="hidden" name="txAmt" value="${txAmt}" />
        <input type="hidden" name="psc" value="${psc}" />
        <input type="hidden" name="pdc" value="${pdc}" />
        <input type="hidden" name="pid" value="${pid}" />
        <input type="hidden" name="scd" value="${ESEWA_MERCHANT_CODE}" />
        <input type="hidden" name="su" value="${successUrl}" />
        <input type="hidden" name="fu" value="${failureUrl}" />
      </form>
      <script>document.getElementById('esewaForm').submit();</script>
      </body></html>
    `;
    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// eSewa success redirect handler — eSewa will redirect user here (with some params, e.g. pid and refId)
app.all('/esewa/success', bodyParser.urlencoded({ extended: true }), async (req, res) => {
  // eSewa often redirects with query params like ?pid=...&refId=... or posts values.
  // We'll read either req.query or req.body.
  const pid = req.query.pid || req.body.pid;
  const refId = req.query.refId || req.body.refId || req.query.rid || req.body.rid;

  if (!pid) {
    return res.send(`<h3>Payment return: missing pid</h3><a href="/">Home</a>`);
  }

  // verify the transaction server-side by calling eSewa transrec endpoint
  // eSewa verification expects POST with: amt, pid, scd, rid/refId (based on docs). We'll supply amt we have in our DB.
  db.get(`SELECT amt := amount, name, amount FROM donations WHERE pid = ?`, [pid], async (err, row) => {
    // NOTE: sqlite3 doesn't support alias the way above in this driver; fetch normally:
    db.get(`SELECT * FROM donations WHERE pid = ?`, [pid], async (err2, tx) => {
      if (err2 || !tx) {
        console.error('TX lookup error', err2);
        return res.send(`<h3>Payment returned — transaction not found (pid ${pid}).</h3><a href="/">Home</a>`);
      }
      try {
        // eSewa verification fields: amt, pid, scd, (rid/refId). Many examples call POST to /epay/transrec.
        const amt = tx.amount; // integer NPR
        const postData = new URLSearchParams();
        postData.append('amt', amt);
        if (refId) postData.append('rid', refId);
        postData.append('pid', pid);
        postData.append('scd', ESEWA_MERCHANT_CODE);

        const resp = await axios.post(ESEWA_TRANSREC, postData.toString(), {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          timeout: 10000
        });

        const body = resp.data ? resp.data.toString() : '';

        // Many implementations look for the string 'Success' or XML that contains COMPLETE/OK.
        // We'll check for common success markers; adjust to whatever eSewa returns for you.
        const success = /Success|success|COMPLETE|OK/i.test(body);

        if (success) {
          // update DB to complete
          db.run(`UPDATE donations SET status='complete', refId = ? WHERE pid = ?`, [refId || '', pid]);
          return res.send(`<h3>Payment verified. Thank you! 🎉</h3>
            <p>Reference: ${refId || 'N/A'}</p>
            <p><a href="/donor.html">Back to Donate page</a></p>`);
        } else {
          db.run(`UPDATE donations SET status='failed', refId = ? WHERE pid = ?`, [refId || '', pid]);
          return res.send(`<h3>Payment NOT verified.</h3><pre>${escapeHtml(body)}</pre><p><a href="/donor.html">Back</a></p>`);
        }
      } catch (e) {
        console.error('Verification error', e && e.response ? e.response.data : e.message || e);
        db.run(`UPDATE donations SET status='failed', refId = ? WHERE pid = ?`, [refId || '', pid]);
        return res.send(`<h3>Verification request failed.</h3><p>${escapeHtml(String(e.message || e))}</p><p><a href="/donor.html">Back</a></p>`);
      }
    });
  });
});

// eSewa failure redirect
app.all('/esewa/failure', (req, res) => {
  res.send(`<h3>Payment failed or cancelled.</h3><p><a href="/donor.html">Back to donate</a></p>`);
});

function escapeHtml(s) {
  return (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// serve donor.html as default
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'donor.html')));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/ (ESEWA_MAIN=${ESEWA_MAIN})`);
});
