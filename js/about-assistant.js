// StayNex About Assistant - Enhanced About Page Experience
// Save this as js/about-assistant.js

class StayNexAboutAssistant {
    constructor() {
        this.teamMembers = [];
        this.companyStats = {
            activeListings: 0,
            totalUsers: 0,
            citiesCovered: 0,
            satisfactionRate: 0
        };
        this.interactionHistory = [];
        this.init();
    }

    init() {
        console.log('StayNex About Assistant Loaded');
        this.loadInteractionHistory();
        this.setupEnhancedNavigation();
        this.setupTeamAnimations();
        this.setupInteractiveStats();
        this.setupScrollAnimations();
        this.setupValueHighlights();
        this.setupAnalyticsTracking();
        this.setupPageOptimizations();
    }

    // Data Management
    loadInteractionHistory() {
        const savedHistory = localStorage.getItem("staynexInteractionHistory");
        if (savedHistory) {
            this.interactionHistory = JSON.parse(savedHistory);
        }
    }

    saveInteraction(action, details = '') {
        const interaction = {
            action,
            details,
            timestamp: new Date().toISOString(),
            page: 'about'
        };
        
        this.interactionHistory.push(interaction);
        
        // Keep only last 50 interactions
        if (this.interactionHistory.length > 50) {
            this.interactionHistory = this.interactionHistory.slice(-50);
        }
        
        localStorage.setItem("staynexInteractionHistory", JSON.stringify(this.interactionHistory));
    }

    // Enhanced Navigation
    setupEnhancedNavigation() {
        this.enhanceHeaderNavigation();
        this.setupSmoothScrolling();
        this.setupSectionTracking();
    }

    enhanceHeaderNavigation() {
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const page = link.getAttribute('href').replace('.html', '');
                this.saveInteraction('navigation_click', page);
            });
        });

        // Update login/signup buttons based on auth status
        this.updateAuthButtons();
    }

    updateAuthButtons() {
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        const userRole = localStorage.getItem("userRole");

        if (isLoggedIn && loginBtn && signupBtn) {
            loginBtn.textContent = 'Login';
            signupBtn.textContent = 'Signup';
            
            loginBtn.onclick = () => {
                if (userRole === 'publisher' || userRole === 'both') {
                    window.location.href = 'publisher.html';
                } else {
                    window.location.href = 'finder.html';
                }
            };
            
            signupBtn.onclick = () => {
                this.showNotification('Profile page coming soon!', 'info');
            };
        }
    }

    setupSmoothScrolling() {
        // Add smooth scrolling to internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupSectionTracking() {
        // Track which sections users view
        const sections = document.querySelectorAll('.content-section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionTitle = entry.target.querySelector('h2')?.textContent || 'Unknown Section';
                    this.saveInteraction('section_viewed', sectionTitle);
                }
            });
        }, { threshold: 0.5 });

        sections.forEach(section => observer.observe(section));
    }

    // Team Animations
    setupTeamAnimations() {
        this.enhanceTeamCards();
        this.setupTeamHoverEffects();
        this.addTeamSocialLinks();
    }

    enhanceTeamCards() {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach((member, index) => {
            // Add staggered animation delay
            member.style.animationDelay = `${index * 0.1}s`;
            member.classList.add('team-member-animated');
            
            // Add click interaction
            member.addEventListener('click', () => {
                this.showTeamMemberDetail(member);
            });
        });

        // Add team animation styles
        this.addTeamAnimationStyles();
    }

    setupTeamHoverEffects() {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach(member => {
            member.addEventListener('mouseenter', () => {
                member.style.transform = 'translateY(-8px) scale(1.02)';
                member.style.boxShadow = '0 15px 30px rgba(0,255,204,0.3)';
            });
            
            member.addEventListener('mouseleave', () => {
                member.style.transform = 'translateY(-5px) scale(1)';
                member.style.boxShadow = '0 10px 20px rgba(0,255,204,0.2)';
            });
        });
    }

    addTeamSocialLinks() {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach(member => {
            const socialLinks = document.createElement('div');
            socialLinks.className = 'team-social-links';
            socialLinks.innerHTML = `
                <a href="#" class="social-link"><i class="fab fa-linkedin"></i></a>
                <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                <a href="#" class="social-link"><i class="fab fa-github"></i></a>
            `;
            
            member.appendChild(socialLinks);
        });

        // Add social link styles
        this.addSocialLinkStyles();
    }

    showTeamMemberDetail(member) {
        const name = member.querySelector('h3').textContent;
        const role = member.querySelector('p').textContent;
        
        this.showNotification(`Learn more about ${name}, our ${role}`, 'info');
        this.saveInteraction('team_member_clicked', name);
    }

    // Interactive Stats
    setupInteractiveStats() {
        this.enhanceStatsDisplay();
        this.setupRealTimeUpdates();
        this.addStatsAnimations();
    }

    enhanceStatsDisplay() {
        const statsGrid = document.getElementById('liveStats');
        if (!statsGrid) return;

        // Add loading animation
        statsGrid.innerHTML = `
            <div class="stat-card">
                <div class="stat-value loading">...</div>
                <div class="stat-label">Active Listings</div>
            </div>
            <div class="stat-card">
                <div class="stat-value loading">...</div>
                <div class="stat-label">Happy Users</div>
            </div>
            <div class="stat-card">
                <div class="stat-value loading">...</div>
                <div class="stat-label">Cities Covered</div>
            </div>
            <div class="stat-card">
                <div class="stat-value loading">...</div>
                <div class="stat-label">Satisfaction Rate</div>
            </div>
        `;

        // Simulate data loading
        setTimeout(() => {
            this.updateLiveStats();
        }, 1000);
    }

    setupRealTimeUpdates() {
        // Update stats every 30 seconds
        setInterval(() => {
            this.updateLiveStats();
        }, 30000);

        // Also update when page becomes visible
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.updateLiveStats();
            }
        });
    }

    addStatsAnimations() {
        const statsGrid = document.getElementById('liveStats');
        if (!statsGrid) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('stats-visible');
                }
            });
        }, { threshold: 0.5 });

        observer.observe(statsGrid);
    }

    updateLiveStats() {
        const stats = this.getCurrentStats();
        const liveStats = document.getElementById('liveStats');
        
        if (!liveStats) return;

        liveStats.innerHTML = `
            <div class="stat-card">
                <div class="stat-value">${this.formatNumber(stats.activeListings)}+</div>
                <div class="stat-label">Active Listings</div>
                <div class="stat-trend">📈 Growing daily</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${this.formatNumber(stats.totalUsers)}+</div>
                <div class="stat-label">Happy Users</div>
                <div class="stat-trend">👥 Community driven</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${this.formatNumber(stats.citiesCovered)}+</div>
                <div class="stat-label">Cities Covered</div>
                <div class="stat-trend">🗺️ Expanding reach</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.satisfactionRate}%</div>
                <div class="stat-label">Satisfaction Rate</div>
                <div class="stat-trend">⭐ Excellent service</div>
            </div>
        `;

        // Add counting animation to stats
        this.animateStatsCounting();
    }

    getCurrentStats() {
        // Get real data from analytics or generate realistic numbers
        const listings = JSON.parse(localStorage.getItem("publishedListings") || "[]");
        const activeListings = listings.filter(l => l.status === 'active').length;
        
        return {
            activeListings: activeListings || Math.floor(Math.random() * 500) + 100,
            totalUsers: Math.floor(Math.random() * 10000) + 5000,
            citiesCovered: Math.floor(Math.random() * 50) + 15,
            satisfactionRate: Math.floor(Math.random() * 15) + 85
        };
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    animateStatsCounting() {
        const statValues = document.querySelectorAll('.stat-value');
        
        statValues.forEach(stat => {
            const finalValue = parseInt(stat.textContent);
            if (isNaN(finalValue)) return;
            
            let current = 0;
            const increment = finalValue / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= finalValue) {
                    stat.textContent = finalValue + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + '+';
                }
            }, 30);
        });
    }

    // Scroll Animations
    setupScrollAnimations() {
        this.animateOnScroll();
        this.setupParallaxEffects();
    }

    animateOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.content-section, .page-header');
        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    setupParallaxEffects() {
        // Simple parallax for header
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.page-header');
            if (parallax) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // Value Highlights
    setupValueHighlights() {
        this.enhanceValueSection();
        this.addInteractiveValues();
    }

    enhanceValueSection() {
        const valuesSection = document.querySelector('.content-section:has(h2 i.fa-handshake)');
        if (!valuesSection) return;

        const valueItems = valuesSection.querySelectorAll('li');
        
        valueItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
            item.classList.add('value-item-animated');
            
            // Add click to highlight
            item.addEventListener('click', () => {
                this.highlightValue(item);
            });
        });
    }

    addInteractiveValues() {
        // Add value icons with animations
        const values = [
            { icon: 'fa-eye', color: '#00f5ff' },
            { icon: 'fa-shield-alt', color: '#00ff87' },
            { icon: 'fa-users', color: '#e75cff' },
            { icon: 'fa-star', color: '#ffcc00' },
            { icon: 'fa-globe', color: '#7a00ff' }
        ];

        const valueIcons = document.createElement('div');
        valueIcons.className = 'value-icons';
        valueIcons.innerHTML = values.map(value => `
            <div class="value-icon" style="--icon-color: ${value.color}">
                <i class="fas ${value.icon}"></i>
            </div>
        `).join('');

        const valuesSection = document.querySelector('.content-section:has(h2 i.fa-handshake)');
        if (valuesSection) {
            valuesSection.appendChild(valueIcons);
            this.addValueIconStyles();
        }
    }

    highlightValue(item) {
        item.style.background = 'rgba(0,255,204,0.1)';
        item.style.borderLeft = '4px solid var(--accent-color)';
        item.style.paddingLeft = '1rem';
        
        setTimeout(() => {
            item.style.background = '';
            item.style.borderLeft = '';
            item.style.paddingLeft = '';
        }, 2000);
    }

    // Analytics Tracking
    setupAnalyticsTracking() {
        this.trackUserEngagement();
        this.trackTimeSpent();
    }

    trackUserEngagement() {
        // Track clicks on important elements
        document.addEventListener('click', (e) => {
            if (e.target.closest('.team-member')) {
                this.saveInteraction('team_interaction', 'click');
            }
            if (e.target.closest('.stat-card')) {
                this.saveInteraction('stat_interaction', 'view');
            }
            if (e.target.closest('.social')) {
                this.saveInteraction('social_click', e.target.closest('.social').href);
            }
        });
    }

    trackTimeSpent() {
        let startTime = Date.now();
        
        window.addEventListener('beforeunload', () => {
            const timeSpent = Date.now() - startTime;
            this.saveInteraction('time_spent', Math.round(timeSpent / 1000) + 's');
        });
    }

    // Page Optimizations
    setupPageOptimizations() {
        this.optimizeImages();
        this.setupLazyLoading();
        this.addPerformanceMonitoring();
    }

    optimizeImages() {
        // Optimize any images on the page
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
            img.style.willChange = 'transform';
        });
    }

    setupLazyLoading() {
        // Lazy load background images if any
        const backgroundElements = document.querySelectorAll('[style*="background-image"]');
        backgroundElements.forEach(el => {
            el.style.backgroundImage = `url('${el.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1')}')`;
        });
    }

    addPerformanceMonitoring() {
        // Monitor page performance
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            this.saveInteraction('page_load_time', loadTime + 'ms');
        });
    }

    // Utility Methods
    showNotification(message, type = 'info') {
        const notificationEl = document.createElement('div');
        notificationEl.className = `about-notification about-notification-${type}`;
        notificationEl.innerHTML = `
            <div class="about-notification-content">
                <div class="about-notification-message">${message}</div>
                <button class="about-notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notificationEl);
        
        // Add styles if not already added
        if (!document.querySelector('#about-notification-styles')) {
            this.addNotificationStyles();
        }
        
        // Show notification
        setTimeout(() => {
            notificationEl.classList.add('about-notification-show');
        }, 100);
        
        // Auto hide after 4 seconds
        setTimeout(() => {
            this.hideNotification(notificationEl);
        }, 4000);
        
        // Close button
        notificationEl.querySelector('.about-notification-close').addEventListener('click', () => {
            this.hideNotification(notificationEl);
        });
    }

    hideNotification(notificationEl) {
        notificationEl.classList.remove('about-notification-show');
        setTimeout(() => {
            if (notificationEl.parentNode) {
                notificationEl.parentNode.removeChild(notificationEl);
            }
        }, 300);
    }

    // Style Methods
    addTeamAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .team-member-animated {
                animation: fadeInUp 0.6s ease forwards;
                opacity: 0;
                transform: translateY(30px);
            }
            
            @keyframes fadeInUp {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .team-social-links {
                display: flex;
                justify-content: center;
                gap: 0.8rem;
                margin-top: 1rem;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .team-member:hover .team-social-links {
                opacity: 1;
            }
        `;
        document.head.appendChild(style);
    }

    addSocialLinkStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .social-link {
                color: var(--text-secondary);
                font-size: 1rem;
                transition: all 0.3s ease;
                padding: 0.5rem;
                border-radius: 50%;
                background: rgba(255,255,255,0.05);
            }
            
            .social-link:hover {
                color: var(--accent-color);
                background: rgba(0,255,204,0.1);
                transform: scale(1.1);
            }
            
            .stat-trend {
                font-size: 0.7rem;
                color: var(--text-secondary);
                margin-top: 0.5rem;
                opacity: 0.8;
            }
            
            .stat-value.loading {
                animation: pulse 1.5s infinite;
            }
            
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            .stats-visible .stat-card {
                animation: scaleIn 0.5s ease forwards;
            }
            
            @keyframes scaleIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    addValueIconStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .value-icons {
                display: flex;
                justify-content: center;
                gap: 1rem;
                margin-top: 2rem;
                flex-wrap: wrap;
            }
            
            .value-icon {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: rgba(255,255,255,0.05);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
                color: var(--icon-color);
                transition: all 0.3s ease;
                animation: float 3s ease-in-out infinite;
            }
            
            .value-icon:hover {
                transform: scale(1.1) rotate(5deg);
                box-shadow: 0 0 20px var(--icon-color);
            }
            
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
            }
            
            .value-item-animated {
                animation: slideInRight 0.6s ease forwards;
                opacity: 0;
                transform: translateX(-30px);
            }
            
            @keyframes slideInRight {
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    addNotificationStyles() {
        const style = document.createElement('style');
        style.id = 'about-notification-styles';
        style.textContent = `
            .about-notification {
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%) translateY(-100px);
                background: rgba(15,15,25,0.95);
                border: 1px solid var(--border-color);
                border-radius: 10px;
                padding: 1rem 1.5rem;
                z-index: 10000;
                backdrop-filter: blur(10px);
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                transition: all 0.3s ease;
                min-width: 300px;
                max-width: 500px;
            }
            
            .about-notification-show {
                transform: translateX(-50%) translateY(0);
            }
            
            .about-notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
            }
            
            .about-notification-message {
                flex: 1;
                color: var(--text-light);
            }
            
            .about-notification-close {
                background: none;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                font-size: 0.9rem;
            }
            
            .about-notification-info {
                border-color: #00f5ff;
            }
            
            .about-notification-success {
                border-color: #00ffcc;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize the about assistant when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.staynexAboutAssistant = new StayNexAboutAssistant();
    
    // Override the updateLiveStats function to use enhanced version
    const originalUpdateLiveStats = window.updateLiveStats;
    if (originalUpdateLiveStats) {
        window.updateLiveStats = function() {
            staynexAboutAssistant.updateLiveStats();
        };
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StayNexAboutAssistant;
}