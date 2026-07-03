/* Enhanced Progress Indicator */
.enhanced-progress-indicator {
    position: fixed;
    top: 100px;
    right: 20px;
    width: 300px;
    background: var(--header-bg);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 1rem;
    z-index: 1000;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

.progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.progress-header span {
    font-weight: 600;
    color: var(--accent-color);
}

.progress-close {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    font-size: 1.2rem;
}

.progress-stats {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
}

.stat {
    text-align: center;
}

.stat-value {
    display: block;
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--accent-color);
}

.stat-label {
    font-size: 0.8rem;
    color: var(--text-secondary);
}

.progress-bar {
    width: 100%;
    height: 6px;
    background: rgba(255,255,255,0.1);
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 1rem;
}

.progress-fill {
    height: 100%;
    background: var(--primary-gradient);
    width: 0%;
    transition: width 0.5s ease;
}

.progress-sections {
    max-height: 200px;
    overflow-y: auto;
}

.section-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 0;
    font-size: 0.9rem;
}

.section-item.read {
    color: var(--accent-color);
}

.section-item.unread {
    color: var(--text-secondary);
}

/* Analytics Panel */
.analytics-panel {
    background: rgba(0,255,204,0.05);
    border: 1px solid rgba(0,255,204,0.2);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 2rem;
}

.analytics-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.analytics-header h4 {
    color: var(--accent-color);
    margin: 0;
}

.analytics-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
}

.analytic {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem;
    background: rgba(255,255,255,0.05);
    border-radius: 6px;
}

.analytic label {
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.analytic span {
    font-weight: 600;
    color: var(--accent-color);
}

.analytics-suggestions {
    background: rgba(255,255,255,0.05);
    padding: 1rem;
    border-radius: 6px;
    font-size: 0.9rem;
}

.analytics-suggestions ul {
    margin: 0.5rem 0 0 1rem;
    padding: 0;
}

/* Acceptance Section */
.acceptance-section {
    background: rgba(0,255,204,0.1);
    border: 2px solid var(--accent-color);
    border-radius: 16px;
    padding: 2rem;
    margin-top: 3rem;
    text-align: center;
}

.acceptance-content h3 {
    color: var(--accent-color);
    margin-bottom: 1rem;
}

.acceptance-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin: 1.5rem 0;
    flex-wrap: wrap;
}

.btn-accept {
    background: var(--primary-gradient);
    border: none;
    border-radius: 25px;
    padding: 1rem 2rem;
    color: #0b132b;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-accept:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,255,204,0.4);
}

.btn-later {
    background: transparent;
    border: 1px solid var(--border-color);
    border-radius: 25px;
    padding: 1rem 2rem;
    color: var(--text-primary);
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-later:hover {
    background: rgba(255,255,255,0.05);
}

.acceptance-stats {
    margin-top: 1rem;
}

/* Responsive Design */
@media (max-width: 768px) {
    .enhanced-progress-indicator {
        position: relative;
        top: auto;
        right: auto;
        width: auto;
        margin: 1rem;
    }
    
    .analytics-stats {
        grid-template-columns: 1fr;
    }
    
    .acceptance-actions {
        flex-direction: column;
    }
}