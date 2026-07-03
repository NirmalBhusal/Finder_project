// StayNex Reviews Assistant - Enhanced Reviews & Feedback System
// Save this as js/reviews-assistant.js

class StayNexReviewsAssistant {
    constructor() {
        this.reviewAnalytics = {
            totalReviews: 0,
            averageRating: 0,
            ratingDistribution: {1: 0, 2: 0, 3: 0, 4: 0, 5: 0},
            recentActivity: []
        };
        this.userReviewHistory = [];
        this.moderatedWords = ['spam', 'fake', 'scam', 'fraud']; // Basic moderation list
        this.init();
    }

    init() {
        console.log('StayNex Reviews Assistant Loaded');
        this.loadReviewAnalytics();
        this.setupEnhancedReviewSystem();
        this.setupReviewAnalytics();
        this.setupSocialFeatures();
        this.setupModerationSystem();
        this.setupHelpSystem();
    }

    // Review Analytics
    loadReviewAnalytics() {
        const reviews = JSON.parse(localStorage.getItem("reviews") || "[]");
        
        this.reviewAnalytics.totalReviews = reviews.length;
        
        // Calculate average rating
        if (reviews.length > 0) {
            const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
            this.reviewAnalytics.averageRating = (totalRating / reviews.length).toFixed(1);
        }
        
        // Calculate rating distribution
        this.reviewAnalytics.ratingDistribution = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};
        reviews.forEach(review => {
            this.reviewAnalytics.ratingDistribution[review.rating]++;
        });
        
        // Recent activity (last 10 reviews)
        this.reviewAnalytics.recentActivity = reviews.slice(0, 10);
        
        // Save analytics
        localStorage.setItem("staynexReviewAnalytics", JSON.stringify(this.reviewAnalytics));
    }

    // Enhanced Review System
    setupEnhancedReviewSystem() {
        // Enhanced star rating with hover effects
        this.setupEnhancedStarRating();
        
        // Character counter for review text
        this.setupCharacterCounter();
        
        // Review validation and suggestions
        this.setupReviewValidation();
        
        // Auto-save draft reviews
        this.setupDraftSaving();
    }

    setupEnhancedStarRating() {
        const stars = document.querySelectorAll('.star-rating-input .star');
        const ratingInput = document.getElementById('userRating');
        
        stars.forEach(star => {
            // Click event
            star.addEventListener('click', () => {
                const rating = parseInt(star.dataset.rating);
                ratingInput.value = rating;
                this.updateStarDisplay(rating);
                this.trackEvent('rating_selected', rating.toString());
            });
            
            // Hover events
            star.addEventListener('mouseenter', () => {
                const hoverRating = parseInt(star.dataset.rating);
                this.updateStarDisplay(hoverRating, true);
            });
            
            star.addEventListener('mouseleave', () => {
                const currentRating = parseInt(ratingInput.value);
                this.updateStarDisplay(currentRating);
            });
        });
    }

    updateStarDisplay(rating, isHover = false) {
        const stars = document.querySelectorAll('.star-rating-input .star');
        stars.forEach(star => {
            const starRating = parseInt(star.dataset.rating);
            star.classList.toggle('active', starRating <= rating);
            star.classList.toggle('hover', isHover && starRating <= rating);
        });
    }

    setupCharacterCounter() {
        const reviewTextarea = document.getElementById('userReview');
        if (!reviewTextarea) return;
        
        // Create character counter
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = 'text-align: right; font-size: 0.8rem; color: #888; margin-top: 5px;';
        reviewTextarea.parentNode.appendChild(counter);
        
        // Update counter
        const updateCounter = () => {
            const length = reviewTextarea.value.length;
            const minLength = 10;
            const maxLength = 500;
            
            counter.textContent = `${length}/${maxLength} characters`;
            
            if (length < minLength) {
                counter.style.color = '#ff5555';
            } else if (length > maxLength * 0.9) {
                counter.style.color = '#ffaa00';
            } else {
                counter.style.color = '#00ffcc';
            }
            
            // Show/hide suggestions based on length
            this.showReviewSuggestions(length);
        };
        
        reviewTextarea.addEventListener('input', updateCounter);
        updateCounter(); // Initial update
    }

    setupReviewValidation() {
        const reviewForm = document.getElementById('reviewForm');
        const reviewTextarea = document.getElementById('userReview');
        
        if (!reviewForm || !reviewTextarea) return;
        
        // Create validation message area
        const validationMsg = document.createElement('div');
        validationMsg.className = 'validation-message';
        validationMsg.style.cssText = 'font-size: 0.8rem; margin-top: 5px; min-height: 20px;';
        reviewTextarea.parentNode.appendChild(validationMsg);
        
        // Real-time validation
        reviewTextarea.addEventListener('input', () => {
            this.validateReviewContent(reviewTextarea.value, validationMsg);
        });
    }

    validateReviewContent(text, validationElement) {
        const minLength = 10;
        const maxLength = 500;
        const length = text.length;
        
        // Clear previous messages
        validationElement.innerHTML = '';
        validationElement.style.color = '';
        
        if (length === 0) {
            return;
        }
        
        if (length < minLength) {
            validationElement.innerHTML = `Please write at least ${minLength} characters (${minLength - length} more needed)`;
            validationElement.style.color = '#ff5555';
            return false;
        }
        
        if (length > maxLength) {
            validationElement.innerHTML = `Review too long (${length - maxLength} characters over limit)`;
            validationElement.style.color = '#ff5555';
            return false;
        }
        
        // Check for moderated words
        const foundWords = this.moderatedWords.filter(word => 
            text.toLowerCase().includes(word.toLowerCase())
        );
        
        if (foundWords.length > 0) {
            validationElement.innerHTML = 'Please avoid using inappropriate language';
            validationElement.style.color = '#ffaa00';
            return false;
        }
        
        // Positive feedback for good length
        if (length >= 50 && length <= 300) {
            validationElement.innerHTML = '✓ Good length for a helpful review';
            validationElement.style.color = '#00ffcc';
        }
        
        return true;
    }

    setupDraftSaving() {
        const reviewTextarea = document.getElementById('userReview');
        const ratingInput = document.getElementById('userRating');
        
        if (!reviewTextarea || !ratingInput) return;
        
        // Load draft on page load
        const draft = localStorage.getItem("staynexReviewDraft");
        if (draft) {
            const draftData = JSON.parse(draft);
            reviewTextarea.value = draftData.text || '';
            if (draftData.rating > 0) {
                ratingInput.value = draftData.rating;
                this.updateStarDisplay(draftData.rating);
            }
            
            // Show draft restored notification
            this.showNotification('Draft review restored', 'info');
        }
        
        // Auto-save draft
        let saveTimeout;
        const saveDraft = () => {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(() => {
                const draftData = {
                    text: reviewTextarea.value,
                    rating: parseInt(ratingInput.value),
                    timestamp: new Date().toISOString()
                };
                
                localStorage.setItem("staynexReviewDraft", JSON.stringify(draftData));
            }, 1000);
        };
        
        reviewTextarea.addEventListener('input', saveDraft);
        ratingInput.addEventListener('change', saveDraft);
        
        // Clear draft on successful submission
        const originalSubmit = window.reviewForm?.onsubmit;
        if (reviewForm) {
            reviewForm.addEventListener('submit', () => {
                localStorage.removeItem("staynexReviewDraft");
            });
        }
    }

    showReviewSuggestions(length) {
        // This would show contextual suggestions based on review length
        // For now, we'll just track this for analytics
        if (length === 50 || length === 100 || length === 200) {
            this.trackEvent('review_length_milestone', length.toString());
        }
    }

    // Review Analytics Display
    setupReviewAnalytics() {
        // Add analytics section to the page
        this.createAnalyticsSection();
        
        // Update analytics when reviews change
        this.observeReviewChanges();
    }

    createAnalyticsSection() {
        const reviewsSection = document.querySelector('.reviews-section');
        if (!reviewsSection) return;
        
        const analyticsHTML = `
            <div class="review-analytics">
                <h3>Review Analytics</h3>
                <div class="analytics-grid">
                    <div class="analytics-card">
                        <div class="analytics-value">${this.reviewAnalytics.totalReviews}</div>
                        <div class="analytics-label">Total Reviews</div>
                    </div>
                    <div class="analytics-card">
                        <div class="analytics-value">${this.reviewAnalytics.averageRating}/5</div>
                        <div class="analytics-label">Average Rating</div>
                    </div>
                    <div class="analytics-card">
                        <div class="analytics-value">${this.getRatingDistributionHTML()}</div>
                        <div class="analytics-label">Rating Distribution</div>
                    </div>
                </div>
            </div>
        `;
        
        const analyticsElement = document.createElement('div');
        analyticsElement.innerHTML = analyticsHTML;
        reviewsSection.insertBefore(analyticsElement, document.getElementById('reviewsGrid'));
        
        // Add analytics styles
        this.addAnalyticsStyles();
    }

    getRatingDistributionHTML() {
        const total = this.reviewAnalytics.totalReviews;
        if (total === 0) return 'No ratings yet';
        
        let html = '';
        for (let i = 5; i >= 1; i--) {
            const count = this.reviewAnalytics.ratingDistribution[i];
            const percentage = total > 0 ? (count / total) * 100 : 0;
            html += `
                <div class="rating-bar">
                    <span class="rating-stars">${'★'.repeat(i)}</span>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${percentage}%"></div>
                    </div>
                    <span class="rating-count">${count}</span>
                </div>
            `;
        }
        return html;
    }

    observeReviewChanges() {
        // Monitor for new reviews and update analytics
        const originalDisplayReviews = window.displayReviews;
        if (originalDisplayReviews) {
            window.displayReviews = () => {
                originalDisplayReviews();
                this.loadReviewAnalytics();
                this.updateAnalyticsDisplay();
            };
        }
    }

    updateAnalyticsDisplay() {
        const analyticsElement = document.querySelector('.review-analytics');
        if (analyticsElement) {
            analyticsElement.querySelector('.analytics-value:nth-child(1)').textContent = this.reviewAnalytics.totalReviews;
            analyticsElement.querySelector('.analytics-value:nth-child(2)').textContent = `${this.reviewAnalytics.averageRating}/5`;
            analyticsElement.querySelector('.analytics-value:nth-child(3)').innerHTML = this.getRatingDistributionHTML();
        }
    }

    // Social Features
    setupSocialFeatures() {
        // Add like functionality to reviews
        this.setupReviewLikes();
        
        // Add review sharing
        this.setupReviewSharing();
        
        // Add review reporting
        this.setupReviewReporting();
    }

    setupReviewLikes() {
        // This would be implemented when displaying reviews
        // For now, we'll add the structure for future implementation
    }

    setupReviewSharing() {
        // Add share buttons to review cards
        // This would be implemented in the displayReviews function
    }

    setupReviewReporting() {
        // Add report functionality for inappropriate reviews
        // This would be implemented in the displayReviews function
    }

    // Moderation System
    setupModerationSystem() {
        // Enhanced content moderation
        this.enhanceContentModeration();
        
        // Review quality scoring
        this.setupQualityScoring();
    }

    enhanceContentModeration() {
        // Extend the basic moderation with more sophisticated checks
        // In a real implementation, this would connect to a moderation API
    }

    setupQualityScoring() {
        // Score reviews based on various quality factors
        // This helps highlight the most helpful reviews
    }

    // Help System
    setupHelpSystem() {
        // Add help button for review writing
        this.addReviewHelpButton();
        
        // Add tooltips for review guidelines
        this.addReviewGuidelines();
    }

    addReviewHelpButton() {
        const reviewForm = document.getElementById('reviewForm');
        if (!reviewForm) return;
        
        const helpButton = document.createElement('button');
        helpButton.type = 'button';
        helpButton.className = 'btn ghost review-help-button';
        helpButton.innerHTML = '<i class="fas fa-question-circle"></i> Writing Tips';
        helpButton.style.marginLeft = '10px';
        
        helpButton.addEventListener('click', () => {
            this.showReviewTips();
        });
        
        // Add after the submit button
        const submitButton = reviewForm.querySelector('button[type="submit"]');
        submitButton.parentNode.appendChild(helpButton);
    }

    showReviewTips() {
        const modal = document.createElement('div');
        modal.className = 'review-tips-modal';
        modal.innerHTML = `
            <div class="review-tips-content">
                <div class="review-tips-header">
                    <h3>Writing a Great Review</h3>
                    <button class="review-tips-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="review-tips-body">
                    <div class="tip-item">
                        <h4>✓ Be Specific</h4>
                        <p>Mention specific features you liked or didn't like about your experience.</p>
                    </div>
                    <div class="tip-item">
                        <h4>✓ Be Balanced</h4>
                        <p>Share both positive aspects and areas for improvement when relevant.</p>
                    </div>
                    <div class="tip-item">
                        <h4>✓ Be Helpful</h4>
                        <p>Focus on information that would help other users make decisions.</p>
                    </div>
                    <div class="tip-item">
                        <h4>✓ Be Respectful</h4>
                        <p>Provide constructive feedback without personal attacks.</p>
                    </div>
                    <div class="tip-item">
                        <h4>✓ Recent Experience</h4>
                        <p>Review based on your most recent experience for accuracy.</p>
                    </div>
                </div>
                <div class="review-tips-footer">
                    <button class="btn primary">Got it!</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add modal styles if not already added
        if (!document.querySelector('#review-tips-modal-styles')) {
            this.addReviewTipsModalStyles();
        }
        
        // Show modal
        setTimeout(() => {
            modal.classList.add('review-tips-modal-show');
        }, 100);
        
        // Close button
        modal.querySelector('.review-tips-close').addEventListener('click', () => {
            this.hideReviewTipsModal(modal);
        });
        
        modal.querySelector('.review-tips-footer .btn').addEventListener('click', () => {
            this.hideReviewTipsModal(modal);
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideReviewTipsModal(modal);
            }
        });
    }

    hideReviewTipsModal(modal) {
        modal.classList.remove('review-tips-modal-show');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    addReviewGuidelines() {
        // Add tooltips and guidelines near the review form
        const reviewTextarea = document.getElementById('userReview');
        if (!reviewTextarea) return;
        
        const guidelines = document.createElement('div');
        guidelines.className = 'review-guidelines';
        guidelines.innerHTML = `
            <p><strong>Review Guidelines:</strong></p>
            <ul>
                <li>Minimum 10 characters</li>
                <li>Be honest and constructive</li>
                <li>No personal information</li>
                <li>Respect privacy of others</li>
            </ul>
        `;
        
        reviewTextarea.parentNode.insertBefore(guidelines, reviewTextarea);
        
        // Add guidelines styles
        this.addGuidelinesStyles();
    }

    // Utility Methods
    trackEvent(action, details = '') {
        const eventData = {
            action,
            details,
            timestamp: new Date().toISOString(),
            page: 'reviews'
        };
        
        const events = JSON.parse(localStorage.getItem("staynexEvents") || "[]");
        events.push(eventData);
        
        // Keep only last 100 events
        if (events.length > 100) {
            events.splice(0, events.length - 100);
        }
        
        localStorage.setItem("staynexEvents", JSON.stringify(events));
    }

    showNotification(message, type = 'info') {
        const notificationEl = document.createElement('div');
        notificationEl.className = `reviews-notification reviews-notification-${type}`;
        notificationEl.innerHTML = `
            <div class="reviews-notification-content">
                <div class="reviews-notification-message">${message}</div>
                <button class="reviews-notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notificationEl);
        
        // Add styles if not already added
        if (!document.querySelector('#reviews-notification-styles')) {
            this.addReviewsNotificationStyles();
        }
        
        // Show notification
        setTimeout(() => {
            notificationEl.classList.add('reviews-notification-show');
        }, 100);
        
        // Auto hide after 4 seconds
        setTimeout(() => {
            this.hideReviewsNotification(notificationEl);
        }, 4000);
        
        // Close button
        notificationEl.querySelector('.reviews-notification-close').addEventListener('click', () => {
            this.hideReviewsNotification(notificationEl);
        });
    }

    hideReviewsNotification(notificationEl) {
        notificationEl.classList.remove('reviews-notification-show');
        setTimeout(() => {
            if (notificationEl.parentNode) {
                notificationEl.parentNode.removeChild(notificationEl);
            }
        }, 300);
    }

    // Style Methods
    addAnalyticsStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .review-analytics {
                background: rgba(15,15,25,0.9);
                padding: 20px;
                border-radius: 15px;
                margin-bottom: 30px;
                border: 1px solid rgba(0,255,204,0.2);
            }
            
            .review-analytics h3 {
                color: var(--primary);
                margin-bottom: 15px;
                text-align: center;
            }
            
            .analytics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }
            
            .analytics-card {
                background: rgba(255,255,255,0.05);
                padding: 15px;
                border-radius: 10px;
                text-align: center;
            }
            
            .analytics-value {
                font-size: 1.8rem;
                font-weight: 700;
                color: var(--primary);
                margin-bottom: 5px;
            }
            
            .analytics-label {
                font-size: 0.9rem;
                color: #ccc;
            }
            
            .rating-bar {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 5px;
                font-size: 0.8rem;
            }
            
            .rating-stars {
                color: #FFD700;
                width: 60px;
            }
            
            .bar-container {
                flex: 1;
                background: rgba(255,255,255,0.1);
                height: 8px;
                border-radius: 4px;
                overflow: hidden;
            }
            
            .bar-fill {
                background: linear-gradient(90deg, var(--secondary), var(--primary));
                height: 100%;
                transition: width 0.5s ease;
            }
            
            .rating-count {
                color: #ccc;
                width: 20px;
                text-align: right;
            }
        `;
        document.head.appendChild(style);
    }

    addReviewsNotificationStyles() {
        const style = document.createElement('style');
        style.id = 'reviews-notification-styles';
        style.textContent = `
            .reviews-notification {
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
            
            .reviews-notification-show {
                transform: translateX(-50%) translateY(0);
            }
            
            .reviews-notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
            }
            
            .reviews-notification-message {
                flex: 1;
                color: var(--text-light);
            }
            
            .reviews-notification-close {
                background: none;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                font-size: 0.9rem;
            }
            
            .reviews-notification-info {
                border-color: #00f5ff;
            }
            
            .reviews-notification-success {
                border-color: #00ffcc;
            }
        `;
        document.head.appendChild(style);
    }

    addReviewTipsModalStyles() {
        const style = document.createElement('style');
        style.id = 'review-tips-modal-styles';
        style.textContent = `
            .review-tips-modal {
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
            
            .review-tips-modal-show {
                opacity: 1;
            }
            
            .review-tips-content {
                background: rgba(15,15,25,0.95);
                border: 1px solid var(--border-color);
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
            
            .review-tips-modal-show .review-tips-content {
                transform: scale(1);
            }
            
            .review-tips-header {
                padding: 1.5rem;
                border-bottom: 1px solid rgba(255,255,255,0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .review-tips-header h3 {
                color: var(--primary);
                margin: 0;
            }
            
            .review-tips-close {
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.2rem;
                cursor: pointer;
                transition: color 0.2s;
            }
            
            .review-tips-close:hover {
                color: var(--text-light);
            }
            
            .review-tips-body {
                padding: 1.5rem;
                color: var(--text-light);
            }
            
            .tip-item {
                margin-bottom: 1.5rem;
            }
            
            .tip-item h4 {
                color: var(--primary);
                margin-bottom: 0.5rem;
            }
            
            .tip-item p {
                margin: 0;
                color: #ccc;
                line-height: 1.5;
            }
            
            .review-tips-footer {
                padding: 1.5rem;
                border-top: 1px solid rgba(255,255,255,0.1);
                text-align: right;
            }
        `;
        document.head.appendChild(style);
    }

    addGuidelinesStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .review-guidelines {
                background: rgba(0,255,204,0.05);
                padding: 12px;
                border-radius: 8px;
                margin-bottom: 10px;
                border: 1px solid rgba(0,255,204,0.2);
                font-size: 0.85rem;
            }
            
            .review-guidelines p {
                margin: 0 0 8px 0;
                color: var(--primary);
                font-weight: 600;
            }
            
            .review-guidelines ul {
                margin: 0;
                padding-left: 20px;
                color: #ccc;
            }
            
            .review-guidelines li {
                margin-bottom: 4px;
            }
            
            .character-counter {
                text-align: right;
                font-size: 0.8rem;
                color: #888;
                margin-top: 5px;
            }
            
            .validation-message {
                font-size: 0.8rem;
                margin-top: 5px;
                min-height: 20px;
            }
            
            .star-rating-input .star.hover {
                color: #FFAA00;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize the reviews assistant when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.staynexReviewsAssistant = new StayNexReviewsAssistant();
    
    // Enhance the existing displayReviews function
    const originalDisplayReviews = window.displayReviews;
    if (originalDisplayReviews) {
        window.displayReviews = function() {
            originalDisplayReviews();
            staynexReviewsAssistant.loadReviewAnalytics();
            staynexReviewsAssistant.updateAnalyticsDisplay();
        };
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StayNexReviewsAssistant;
}