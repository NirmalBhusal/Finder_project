// StayNex Assistant - Publisher Dashboard Enhancement
// Save this as js/assistant-loader.js

class StayNexAssistant {
    constructor() {
        this.analyticsData = {
            totalUsers: 0,
            satisfactionRate: 85,
            listingsCount: 0,
            cityCoverage: 0
        };
        this.notifications = [];
        this.init();
    }

    init() {
        console.log('StayNex Assistant Loaded');
        this.setupAnalytics();
        this.setupNotifications();
        this.setupPerformanceMonitoring();
        this.setupHelpSystem();
    }

    // Analytics Enhancement
    setupAnalytics() {
        // Enhanced analytics tracking
        this.updateAnalyticsData();
        
        // Track user interactions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn') || e.target.closest('.sidebar-nav a')) {
                this.trackInteraction('button_click', e.target.textContent.trim());
            }
        });

        // Track form submissions
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', () => {
                this.trackInteraction('form_submit', form.id);
            });
        });
    }

    updateAnalyticsData() {
        const listings = JSON.parse(localStorage.getItem("publishedListings") || "[]");
        
        this.analyticsData.listingsCount = listings.length;
        
        // Calculate city coverage
        const cities = [...new Set(listings.map(listing => listing.district))];
        this.analyticsData.cityCoverage = cities.length;
        
        // Update satisfaction rate based on listing quality
        let qualityScore = 0;
        listings.forEach(listing => {
            let score = 0;
            if (listing.photo && listing.photo !== "N/A") score += 20;
            if (listing.description && listing.description.length > 50) score += 20;
            if (listing.amenities && listing.amenities.split(', ').length >= 3) score += 20;
            if (listing.contact && listing.contact.length === 10) score += 20;
            if (listing.price && listing.price > 0) score += 20;
            qualityScore += score;
        });
        
        if (listings.length > 0) {
            this.analyticsData.satisfactionRate = Math.min(95, Math.max(70, Math.round(qualityScore / listings.length)));
        }
        
        // Estimate user count based on activity
        const activity = JSON.parse(localStorage.getItem("userActivity") || "[]");
        this.analyticsData.totalUsers = Math.max(1, Math.round(activity.length / 5));
        
        // Save to localStorage for persistence
        localStorage.setItem("staynexAnalytics", JSON.stringify(this.analyticsData));
    }

    trackInteraction(type, details) {
        const activity = {
            type,
            details,
            timestamp: new Date().toISOString(),
            page: window.location.href
        };
        
        const userActivity = JSON.parse(localStorage.getItem("userActivity") || "[]");
        userActivity.push(activity);
        
        // Keep only last 100 activities
        if (userActivity.length > 100) {
            userActivity.splice(0, userActivity.length - 100);
        }
        
        localStorage.setItem("userActivity", JSON.stringify(userActivity));
    }

    // Notifications System
    setupNotifications() {
        this.loadNotifications();
        this.showWelcomeNotification();
        
        // Check for new notifications periodically
        setInterval(() => {
            this.checkForNotifications();
        }, 30000); // Check every 30 seconds
    }

    loadNotifications() {
        const savedNotifications = localStorage.getItem("staynexNotifications");
        if (savedNotifications) {
            this.notifications = JSON.parse(savedNotifications);
        } else {
            // Default notifications
            this.notifications = [
                {
                    id: 1,
                    type: 'info',
                    title: 'Welcome to StayNex Publisher Dashboard',
                    message: 'Start by publishing your first listing to get discovered by travelers.',
                    timestamp: new Date().toISOString(),
                    read: false
                },
                {
                    id: 2,
                    type: 'tip',
                    title: 'Pro Tip: Add High-Quality Photos',
                    message: 'Listings with photos get 3x more views than those without.',
                    timestamp: new Date().toISOString(),
                    read: false
                }
            ];
            this.saveNotifications();
        }
    }

    saveNotifications() {
        localStorage.setItem("staynexNotifications", JSON.stringify(this.notifications));
    }

    showWelcomeNotification() {
        if (!localStorage.getItem("welcomeShown")) {
            this.showNotification({
                type: 'success',
                title: 'Welcome!',
                message: 'Your publisher dashboard is ready. Start managing your listings efficiently.',
                autoHide: true
            });
            localStorage.setItem("welcomeShown", "true");
        }
    }

    checkForNotifications() {
        // In a real app, this would check with a server
        // For demo, we'll just show occasional tips
        const tips = [
            "Complete your profile to build trust with potential guests.",
            "Respond quickly to inquiries - it improves your listing ranking.",
            "Consider offering weekly or monthly discounts for longer stays.",
            "Update your calendar regularly to avoid double bookings.",
            "Ask satisfied guests for reviews to build your reputation."
        ];
        
        // 10% chance to show a tip
        if (Math.random() < 0.1) {
            const randomTip = tips[Math.floor(Math.random() * tips.length)];
            this.showNotification({
                type: 'tip',
                title: 'StayNex Tip',
                message: randomTip,
                autoHide: true
            });
        }
    }

    showNotification(notification) {
        // Create notification element
        const notificationEl = document.createElement('div');
        notificationEl.className = `staynex-notification staynex-notification-${notification.type}`;
        notificationEl.innerHTML = `
            <div class="staynex-notification-icon">
                <i class="fas fa-${this.getNotificationIcon(notification.type)}"></i>
            </div>
            <div class="staynex-notification-content">
                <div class="staynex-notification-title">${notification.title}</div>
                <div class="staynex-notification-message">${notification.message}</div>
            </div>
            <button class="staynex-notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add to page
        document.body.appendChild(notificationEl);
        
        // Add styles if not already added
        if (!document.querySelector('#staynex-notification-styles')) {
            this.addNotificationStyles();
        }
        
        // Show notification
        setTimeout(() => {
            notificationEl.classList.add('staynex-notification-show');
        }, 100);
        
        // Close button
        notificationEl.querySelector('.staynex-notification-close').addEventListener('click', () => {
            this.hideNotification(notificationEl);
        });
        
        // Auto hide if specified
        if (notification.autoHide) {
            setTimeout(() => {
                this.hideNotification(notificationEl);
            }, 5000);
        }
        
        // Save to notifications list
        if (notification.save !== false) {
            this.notifications.unshift({
                id: Date.now(),
                type: notification.type,
                title: notification.title,
                message: notification.message,
                timestamp: new Date().toISOString(),
                read: false
            });
            this.saveNotifications();
        }
    }

    hideNotification(notificationEl) {
        notificationEl.classList.remove('staynex-notification-show');
        setTimeout(() => {
            if (notificationEl.parentNode) {
                notificationEl.parentNode.removeChild(notificationEl);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            'info': 'info-circle',
            'success': 'check-circle',
            'warning': 'exclamation-triangle',
            'error': 'exclamation-circle',
            'tip': 'lightbulb'
        };
        return icons[type] || 'info-circle';
    }

    addNotificationStyles() {
        const style = document.createElement('style');
        style.id = 'staynex-notification-styles';
        style.textContent = `
            .staynex-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(15,15,25,0.95);
                border: 1px solid rgba(0,255,204,0.3);
                border-radius: 10px;
                padding: 15px;
                margin-bottom: 10px;
                max-width: 350px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                backdrop-filter: blur(10px);
                transform: translateX(400px);
                opacity: 0;
                transition: all 0.3s ease;
                z-index: 10000;
                display: flex;
                align-items: flex-start;
            }
            
            .staynex-notification-show {
                transform: translateX(0);
                opacity: 1;
            }
            
            .staynex-notification-icon {
                font-size: 1.2rem;
                margin-right: 12px;
                margin-top: 2px;
            }
            
            .staynex-notification-info .staynex-notification-icon {
                color: #00f5ff;
            }
            
            .staynex-notification-success .staynex-notification-icon {
                color: #00ffcc;
            }
            
            .staynex-notification-warning .staynex-notification-icon {
                color: #ffaa00;
            }
            
            .staynex-notification-error .staynex-notification-icon {
                color: #ff5555;
            }
            
            .staynex-notification-tip .staynex-notification-icon {
                color: #ffcc00;
            }
            
            .staynex-notification-content {
                flex: 1;
            }
            
            .staynex-notification-title {
                font-weight: 600;
                margin-bottom: 5px;
                color: #fff;
            }
            
            .staynex-notification-message {
                color: #a0a0a0;
                font-size: 0.9rem;
                line-height: 1.4;
            }
            
            .staynex-notification-close {
                background: none;
                border: none;
                color: #a0a0a0;
                cursor: pointer;
                margin-left: 10px;
                font-size: 0.9rem;
                transition: color 0.2s;
            }
            
            .staynex-notification-close:hover {
                color: #fff;
            }
        `;
        document.head.appendChild(style);
    }

    // Performance Monitoring
    setupPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            this.trackPerformance('page_load', loadTime);
        });

        // Monitor form submission performance
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                const startTime = performance.now();
                
                // Simulate processing time
                setTimeout(() => {
                    const endTime = performance.now();
                    this.trackPerformance('form_process', endTime - startTime);
                }, 100);
            });
        });
    }

    trackPerformance(metric, value) {
        const performanceData = JSON.parse(localStorage.getItem("staynexPerformance") || "{}");
        
        if (!performanceData[metric]) {
            performanceData[metric] = [];
        }
        
        performanceData[metric].push({
            value: Math.round(value),
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 entries per metric
        if (performanceData[metric].length > 50) {
            performanceData[metric].splice(0, performanceData[metric].length - 50);
        }
        
        localStorage.setItem("staynexPerformance", JSON.stringify(performanceData));
    }

    // Help System
    setupHelpSystem() {
        // Add help tooltips to form fields
        this.addFormFieldHelp();
        
        // Add contextual help based on current section
        this.addContextualHelp();
    }

    addFormFieldHelp() {
        const helpData = {
            'title': 'Use your real name or business name for trust and recognition.',
            'category': 'Select the most appropriate category for your property.',
            'price': 'Set a competitive price based on your location and amenities.',
            'district': 'Enter the district where your property is located.',
            'address': 'Provide the complete address for accurate location services.',
            'contact': 'Your phone number will be shown to interested guests.',
            'amenities': 'Select all amenities available to attract more guests.',
            'description': 'Write a detailed description highlighting unique features.'
        };
        
        Object.keys(helpData).forEach(fieldName => {
            const input = document.querySelector(`[name="${fieldName}"]`);
            if (input) {
                const helpIcon = document.createElement('i');
                helpIcon.className = 'fas fa-question-circle staynex-help-icon';
                helpIcon.title = helpData[fieldName];
                
                // Position the help icon
                const formGroup = input.closest('.form-group');
                if (formGroup) {
                    const label = formGroup.querySelector('label');
                    if (label) {
                        label.appendChild(helpIcon);
                    }
                }
            }
        });
        
        // Add help icon styles
        this.addHelpStyles();
    }

    addHelpStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .staynex-help-icon {
                color: #00f5ff;
                margin-left: 5px;
                cursor: help;
                font-size: 0.8rem;
                opacity: 0.7;
                transition: opacity 0.2s;
            }
            
            .staynex-help-icon:hover {
                opacity: 1;
            }
        `;
        document.head.appendChild(style);
    }

    addContextualHelp() {
        // Add help button to dashboard
        const helpButton = document.createElement('button');
        helpButton.className = 'btn ghost staynex-help-button';
        helpButton.innerHTML = '<i class="fas fa-question-circle"></i> Help';
        helpButton.style.position = 'fixed';
        helpButton.style.bottom = '20px';
        helpButton.style.right = '20px';
        helpButton.style.zIndex = '1000';
        
        helpButton.addEventListener('click', () => {
            this.showHelpModal();
        });
        
        document.body.appendChild(helpButton);
    }

    showHelpModal() {
        const currentSection = document.querySelector('.content-section.active').id;
        const helpContent = this.getHelpContent(currentSection);
        
        const modal = document.createElement('div');
        modal.className = 'staynex-help-modal';
        modal.innerHTML = `
            <div class="staynex-help-modal-content">
                <div class="staynex-help-modal-header">
                    <h3>StayNex Help</h3>
                    <button class="staynex-help-modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="staynex-help-modal-body">
                    ${helpContent}
                </div>
                <div class="staynex-help-modal-footer">
                    <button class="btn primary">Got it!</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add modal styles if not already added
        if (!document.querySelector('#staynex-help-modal-styles')) {
            this.addHelpModalStyles();
        }
        
        // Show modal
        setTimeout(() => {
            modal.classList.add('staynex-help-modal-show');
        }, 100);
        
        // Close button
        modal.querySelector('.staynex-help-modal-close').addEventListener('click', () => {
            this.hideHelpModal(modal);
        });
        
        modal.querySelector('.staynex-help-modal-footer .btn').addEventListener('click', () => {
            this.hideHelpModal(modal);
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideHelpModal(modal);
            }
        });
    }

    hideHelpModal(modal) {
        modal.classList.remove('staynex-help-modal-show');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    getHelpContent(section) {
        const helpContents = {
            'dashboard': `
                <h4>Dashboard Overview</h4>
                <p>Your dashboard provides a quick overview of your publishing activity:</p>
                <ul>
                    <li><strong>Total Listings:</strong> Number of properties you've published</li>
                    <li><strong>Active Listings:</strong> Properties currently visible to users</li>
                    <li><strong>Total Views:</strong> Estimated views across all your listings</li>
                    <li><strong>Response Rate:</strong> Based on listing completeness and quality</li>
                </ul>
                <p>Use the Quick Actions to quickly add new listings or manage existing ones.</p>
            `,
            'publish': `
                <h4>Publishing a New Listing</h4>
                <p>Fill out all required fields to create an attractive listing:</p>
                <ul>
                    <li><strong>Your Name:</strong> Use your real name or business name</li>
                    <li><strong>Category:</strong> Select the most appropriate property type</li>
                    <li><strong>Price:</strong> Set a competitive nightly rate in NPR</li>
                    <li><strong>Location:</strong> Provide accurate location details</li>
                    <li><strong>Contact:</strong> Your phone number for guest inquiries</li>
                    <li><strong>Amenities:</strong> Select all available features</li>
                    <li><strong>Description:</strong> Write a detailed, appealing description</li>
                    <li><strong>Images:</strong> Upload high-quality photos of your property</li>
                </ul>
                <p>Complete listings with photos and detailed descriptions perform better.</p>
            `,
            'listings': `
                <h4>Managing Your Listings</h4>
                <p>This section shows all your published properties:</p>
                <ul>
                    <li>View all your listings in a grid layout</li>
                    <li>Use the search box to find specific listings</li>
                    <li>Filter by category to organize your properties</li>
                    <li>Edit listings to update information or photos</li>
                    <li>Delete listings you no longer wish to publish</li>
                </ul>
                <p>Keep your listings updated with current prices and availability.</p>
            `,
            'analytics': `
                <h4>Listing Analytics</h4>
                <p>Track the performance of your listings:</p>
                <ul>
                    <li><strong>Total Views:</strong> How many times your listings were viewed</li>
                    <li><strong>Inquiries:</strong> Number of guest inquiries received</li>
                    <li><strong>Bookings:</strong> Successful bookings through the platform</li>
                    <li><strong>Average Rating:</strong> Guest satisfaction score</li>
                </ul>
                <p>Analytics help you understand what works and improve your listings.</p>
            `,
            'settings': `
                <h4>Account Settings</h4>
                <p>Manage your publisher account information:</p>
                <ul>
                    <li>Update your personal or business details</li>
                    <li>Set notification preferences</li>
                    <li>Manage communication settings</li>
                    <li>Update your bio to build trust with guests</li>
                </ul>
                <p>A complete profile increases credibility with potential guests.</p>
            `
        };
        
        return helpContents[section] || `
            <h4>StayNex Help</h4>
            <p>Welcome to the StayNex Publisher Dashboard! This tool helps you manage your property listings efficiently.</p>
            <p>Navigate between sections using the sidebar menu:</p>
            <ul>
                <li><strong>Dashboard:</strong> Overview of your publishing activity</li>
                <li><strong>Publish New:</strong> Create new property listings</li>
                <li><strong>My Listings:</strong> Manage your existing listings</li>
                <li><strong>Analytics:</strong> View performance metrics</li>
                <li><strong>Settings:</strong> Manage your account preferences</li>
            </ul>
        `;
    }

    addHelpModalStyles() {
        const style = document.createElement('style');
        style.id = 'staynex-help-modal-styles';
        style.textContent = `
            .staynex-help-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .staynex-help-modal-show {
                opacity: 1;
            }
            
            .staynex-help-modal-content {
                background: rgba(15,15,25,0.95);
                border: 1px solid rgba(0,255,204,0.3);
                border-radius: 15px;
                width: 90%;
                max-width: 500px;
                max-height: 80vh;
                overflow: auto;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            
            .staynex-help-modal-show .staynex-help-modal-content {
                transform: scale(1);
            }
            
            .staynex-help-modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid rgba(255,255,255,0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .staynex-help-modal-header h3 {
                color: var(--primary);
                margin: 0;
            }
            
            .staynex-help-modal-close {
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.2rem;
                cursor: pointer;
                transition: color 0.2s;
            }
            
            .staynex-help-modal-close:hover {
                color: var(--text-light);
            }
            
            .staynex-help-modal-body {
                padding: 1.5rem;
                color: var(--text-light);
            }
            
            .staynex-help-modal-body h4 {
                color: var(--primary);
                margin-bottom: 1rem;
            }
            
            .staynex-help-modal-body ul {
                padding-left: 1.5rem;
                margin-bottom: 1.5rem;
            }
            
            .staynex-help-modal-body li {
                margin-bottom: 0.5rem;
            }
            
            .staynex-help-modal-footer {
                padding: 1.5rem;
                border-top: 1px solid rgba(255,255,255,0.1);
                text-align: right;
            }
        `;
        document.head.appendChild(style);
    }

    // Public methods for integration with main dashboard
    getCurrentStats() {
        this.updateAnalyticsData();
        return this.analyticsData;
    }

    updateListingsCount() {
        this.updateAnalyticsData();
    }

    updateCityCoverage() {
        this.updateAnalyticsData();
    }

    updateSatisfactionRate() {
        this.updateAnalyticsData();
    }

    showSuccessMessage(message) {
        this.showNotification({
            type: 'success',
            title: 'Success',
            message: message,
            autoHide: true
        });
    }

    showErrorMessage(message) {
        this.showNotification({
            type: 'error',
            title: 'Error',
            message: message,
            autoHide: true
        });
    }
}

// Initialize the assistant when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.staynexAssistant = new StayNexAssistant();
    
    // Make analytics data available globally
    window.staynexAnalytics = {
        getCurrentStats: () => staynexAssistant.getCurrentStats(),
        updateListingsCount: () => staynexAssistant.updateListingsCount(),
        updateCityCoverage: () => staynexAssistant.updateCityCoverage(),
        updateSatisfactionRate: () => staynexAssistant.updateSatisfactionRate()
    };
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StayNexAssistant;
}