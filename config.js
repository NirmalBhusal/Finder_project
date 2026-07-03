// config.js
const Config = {
  supabase: {
    url: 'https://jtubmyxkafuslqrtkxcb.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0dWJteXhrYWZ1c2xxcnRreGNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1MDYwODIsImV4cCI6MjA3NjA4MjA4Mn0.QuwPl7zliU_Kzi6V0OT6uBieWYT0QHDYzBShNWk8uys'
  }
};

// Validate configuration
if (!Config.supabase.url || !Config.supabase.anonKey) {
  console.error('Missing Supabase configuration');
  alert('Configuration error. Please contact support.');
}