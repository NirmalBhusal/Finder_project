// StayNex Finder Assistant - Enhanced Search & Discovery
// Save this as js/finder-assistant.js

class StayNexFinderAssistant {
    constructor() {
        this.favorites = new Set();
        this.searchHistory = [];
        this.userPreferences = {};
        this.init();
    }

    init() {
        console.log('StayNex Finder Assistant Loaded');
        this.loadUserData();
        this.setupEnhancedSearch();
        this.setupFavoritesSystem();
        this.setupSmartSuggestions();
        this.setupPerformanceTracking();
        this.setupHelpSystem();
    }

    // User Data Management
    loadUserData() {
        // Load favorites
        const savedFavorites = localStorage.getItem("staynexFavorites");
        if (savedFavorites) {
            this.favorites = new Set(JSON.parse(savedFavorites));
        }

        // Load search history
        const savedHistory = localStorage.getItem("staynexSearchHistory");
        if (savedHistory) {
            this.searchHistory = JSON.parse(savedHistory);
        }

        // Load user preferences
        const savedPrefs = localStorage.getItem("staynexUserPreferences");
        if (savedPrefs) {
            this.userPreferences = JSON.parse(savedPrefs);
        } else {
            // Set default preferences
            this.userPreferences = {
                preferredDistricts: [],
                priceRange: { min: 0, max: 100000 },
                preferredCategories: [],
                notifications: true,
                autoSaveSearches: true
            };
            this.saveUserPreferences();
        }
    }

    saveFavorites() {
        localStorage.setItem("staynexFavorites", JSON.stringify([...this.favorites]));
    }

    saveSearchHistory() {
        // Keep only last 20 searches
        if (this.searchHistory.length > 20) {
            this.searchHistory = this.searchHistory.slice(-20);
        }
        localStorage.setItem("staynexSearchHistory", JSON.stringify(this.searchHistory));
    }

    saveUserPreferences() {
        localStorage.setItem("staynexUserPreferences", JSON.stringify(this.userPreferences));
    }

    // Enhanced Search System
    setupEnhancedSearch() {
        const searchInput = document.getElementById('searchKeyword');
        const searchBtn = document.getElementById('searchBtn');
        const categoryFilter = document.getElementById('filterCategory');

        // Add search suggestions
        this.setupSearchSuggestions(searchInput);

        // Enhanced search with filters
        searchBtn.addEventListener('click', () => {
            this.performEnhancedSearch();
        });

        // Auto-search on category change if there's a search term
        categoryFilter.addEventListener('change', () => {
            if (searchInput.value.trim()) {
                this.performEnhancedSearch();
            }
        });

        // Enter key search
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                this.performEnhancedSearch();
            }
        });

        // Real-time search with debouncing
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                if (searchInput.value.length >= 3) {
                    this.performEnhancedSearch();
                }
            }, 500);
        });
    }

    setupSearchSuggestions(searchInput) {
        // Create suggestions container
        const suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'search-suggestions';
        searchInput.parentNode.appendChild(suggestionsContainer);

        // Add styles for suggestions
        this.addSearchSuggestionStyles();

        // Show suggestions on focus
        searchInput.addEventListener('focus', () => {
            this.showSearchSuggestions(searchInput, suggestionsContainer);
        });

        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.parentNode.contains(e.target)) {
                suggestionsContainer.style.display = 'none';
            }
        });

        // Handle suggestion selection
        suggestionsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('suggestion-item')) {
                searchInput.value = e.target.textContent;
                suggestionsContainer.style.display = 'none';
                this.performEnhancedSearch();
            }
        });
    }

    showSearchSuggestions(searchInput, container) {
        const currentValue = searchInput.value.toLowerCase();
        
        // Get unique search terms from history
        const recentSearches = [...new Set(this.searchHistory)]
            .filter(term => term.toLowerCase().includes(currentValue))
            .slice(0, 5);

        // Get popular districts from listings
        const listings = JSON.parse(localStorage.getItem("publishedListings") || "[]");
        const districts = [...new Set(listings.map(l => l.district))]
            .filter(district => district.toLowerCase().includes(currentValue))
            .slice(0, 5);

        if (recentSearches.length === 0 && districts.length === 0 && currentValue.length < 2) {
            container.style.display = 'none';
            return;
        }

        let html = '';
        
        if (recentSearches.length > 0) {
            html += '<div class="suggestion-group">Recent Searches</div>';
            recentSearches.forEach(term => {
                html += `<div class="suggestion-item">${term}</div>`;
            });
        }

        if (districts.length > 0) {
            html += '<div class="suggestion-group">Popular Locations</div>';
            districts.forEach(district => {
                html += `<div class="suggestion-item">${district}</div>`;
            });
        }

        container.innerHTML = html;
        container.style.display = 'block';
    }

    performEnhancedSearch() {
        const category = document.getElementById('filterCategory').value;
        const keyword = document.getElementById('searchKeyword').value.trim();

        // Save to search history
        if (keyword && this.userPreferences.autoSaveSearches) {
            this.searchHistory.push(keyword);
            this.saveSearchHistory();
        }

        // Enhanced filtering with scoring
        const listings = JSON.parse(localStorage.getItem("publishedListings") || "[]");
        const filtered = listings.filter(item => {
            // Category filter
            if (category && item.category.toLowerCase() !== category.toLowerCase()) {
                return false;
            }

            // Keyword search with multiple fields
            if (keyword) {
                const searchFields = [
                    item.title,
                    item.address,
                    item.district,
                    item.description,
                    item.amenities
                ].join(' ').toLowerCase();

                if (!searchFields.includes(keyword.toLowerCase())) {
                    return false;
                }
            }

            return true;
        });

        // Sort by relevance (you can enhance this with more sophisticated scoring)
        filtered.sort((a, b) => {
            let scoreA = this.calculateRelevanceScore(a, keyword);
            let scoreB = this.calculateRelevanceScore(b, keyword);
            return scoreB - scoreA;
        });

        this.displayEnhancedResults(filtered, keyword);
    }

    calculateRelevanceScore(listing, keyword) {
        let score = 0;
        
        // Boost score for favorites
        if (this.favorites.has(listing.id)) {
            score += 10;
        }

        // Boost for complete listings
        if (listing.photo && listing.photo !== "N/A") score += 5;
        if (listing.description && listing.description.length > 50) score += 3;
        if (listing.amenities && listing.amenities.split(', ').length >= 3) score += 2;

        // Keyword matching boosts
        if (keyword) {
            const fields = [
                { value: listing.title, weight: 5 },
                { value: listing.district, weight: 3 },
                { value: listing.address, weight: 2 },
                { value: listing.description, weight: 1 }
            ];

            fields.forEach(field => {
                if (field.value.toLowerCase().includes(keyword.toLowerCase())) {
                    score += field.weight;
                }
            });
        }

        return score;
    }

    displayEnhancedResults(listings, searchTerm) {
        const feed = document.getElementById('listingFeed');
        
        if (listings.length === 0) {
            feed.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No listings found</h3>
                    <p>${searchTerm ? `No results for "${searchTerm}"` : 'Try adjusting your search criteria'}</p>
                    ${searchTerm ? `<button class="btn primary" onclick="staynexFinderAssistant.clearSearch()" style="margin-top: 1rem;">Clear Search</button>` : ''}
                </div>
            `;
            return;
        }

        let html = '';
        
        // Search summary
        html += `
            <div class="search-summary">
                <p>Found ${listings.length} ${listings.length === 1 ? 'listing' : 'listings'} 
                ${searchTerm ? `for "${searchTerm}"` : ''}</p>
                <div class="result-actions">
                    <button class="btn ghost" onclick="staynexFinderAssistant.toggleSort()">
                        <i class="fas fa-sort"></i> Sort
                    </button>
                </div>
            </div>
        `;

        // Listings grid
        listings.forEach(listing => {
            const isFavorite = this.favorites.has(listing.id);
            html += `
                <div class="post-card" data-listing-id="${listing.id}">
                    <div class="post-header">
                        <div class="post-user">
                            <i class="fa-solid fa-user-circle" style="color:var(--primary); font-size:1.4rem;"></i>
                            <div>
                                <h4>${listing.title}</h4>
                                <span class="category-tag">${listing.category}</span>
                            </div>
                        </div>
                        <div class="listing-actions">
                            <span class="price">NPR ${listing.price}</span>
                            <button class="favorite-btn ${isFavorite ? 'favorited' : ''}" 
                                    onclick="staynexFinderAssistant.toggleFavorite('${listing.id}')">
                                <i class="fas ${isFavorite ? 'fa-heart' : 'fa-heart'}"></i>
                            </button>
                        </div>
                    </div>

                    <img src="${listing.photo !== 'N/A' ? listing.photo : 'https://images.unsplash.com/photo-1560185127-6ed189bf02b6?auto=format&fit=crop&w=800&q=80'}" 
                         alt="${listing.title}" class="post-image">

                    <div class="post-content">
                        <p><i class="fa-solid fa-location-dot"></i> ${listing.address}, ${listing.district}</p>
                        <p class="desc">${listing.description || 'No description provided.'}</p>
                        <p class="amenities"><i class="fa-solid fa-check"></i> ${listing.amenities || 'Standard facilities'}</p>
                        <button class="contact-btn" data-owner="${listing.title}" data-phone="${listing.contact}">
                            <i class="fas fa-phone-alt"></i> Contact Owner
                        </button>
                    </div>
                </div>
            `;
        });

        feed.innerHTML = html;

        // Re-bind modal events
        this.bindModalEvents();
    }

    // Favorites System
    setupFavoritesSystem() {
        // Add favorites filter button to UI
        const filtersSection = document.querySelector('.filters');
        const favoritesBtn = document.createElement('button');
        favoritesBtn.className = 'btn ghost';
        favoritesBtn.innerHTML = '<i class="fas fa-heart"></i> Favorites';
        favoritesBtn.onclick = () => this.showFavorites();
        filtersSection.appendChild(favoritesBtn);

        // Add favorites styles
        this.addFavoritesStyles();
    }

    toggleFavorite(listingId) {
        if (this.favorites.has(listingId)) {
            this.favorites.delete(listingId);
            this.showNotification('Removed from favorites', 'info');
        } else {
            this.favorites.add(listingId);
            this.showNotification('Added to favorites', 'success');
        }
        
        this.saveFavorites();
        this.updateFavoriteButton(listingId);
    }

    updateFavoriteButton(listingId) {
        const favoriteBtn = document.querySelector(`[data-listing-id="${listingId}"] .favorite-btn`);
        if (favoriteBtn) {
            const isFavorite = this.favorites.has(listingId);
            favoriteBtn.classList.toggle('favorited', isFavorite);
            favoriteBtn.innerHTML = `<i class="fas ${isFavorite ? 'fa-heart' : 'fa-heart'}"></i>`;
        }
    }

    showFavorites() {
        const listings = JSON.parse(localStorage.getItem("publishedListings") || "[]");
        const favoriteListings = listings.filter(listing => this.favorites.has(listing.id));
        
        if (favoriteListings.length === 0) {
            this.showNotification('You have no favorite listings yet', 'info');
            return;
        }

        this.displayEnhancedResults(favoriteListings, '');
        this.showNotification(`Showing ${favoriteListings.length} favorite listings`, 'success');
    }

    // Smart Suggestions
    setupSmartSuggestions() {
        // Show personalized suggestions based on user behavior
        this.showPersonalizedSuggestions();
    }

    showPersonalizedSuggestions() {
        // This would typically be called after some user interactions
        // For now, we'll show some initial tips
        setTimeout(() => {
            if (this.searchHistory.length === 0) {
                this.showNotification(
                    '💡 Tip: Use specific keywords like "apartment Kathmandu" for better results',
                    'tip'
                );
            }
        }, 3000);
    }

    // Performance Tracking
    setupPerformanceTracking() {
        // Track search performance and user interactions
        window.addEventListener('load', () => {
            this.trackEvent('page_loaded', 'finder');
        });

        // Track search interactions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.contact-btn')) {
                this.trackEvent('contact_clicked', e.target.dataset.owner);
            }
            
            if (e.target.closest('.favorite-btn')) {
                this.trackEvent('favorite_toggled');
            }
        });
    }

    trackEvent(action, details = '') {
        const eventData = {
            action,
            details,
            timestamp: new Date().toISOString(),
            page: 'finder'
        };
        
        const events = JSON.parse(localStorage.getItem("staynexEvents") || "[]");
        events.push(eventData);
        
        // Keep only last 100 events
        if (events.length > 100) {
            events.splice(0, events.length - 100);
        }
        
        localStorage.setItem("staynexEvents", JSON.stringify(events));
    }

    // Help System
    setupHelpSystem() {
        // Add help button
        const helpButton = document.createElement('button');
        helpButton.className = 'btn ghost finder-help-button';
        helpButton.innerHTML = '<i class="fas fa-question-circle"></i> Help';
        helpButton.style.position = 'fixed';
        helpButton.style.bottom = '20px';
        helpButton.style.right = '20px';
        helpButton.style.zIndex = '1000';
        
        helpButton.addEventListener('click', () => {
            this.showFinderHelp();
        });
        
        document.body.appendChild(helpButton);
    }

    showFinderHelp() {
        const modal = document.createElement('div');
        modal.className = 'finder-help-modal';
        modal.innerHTML = `
            <div class="finder-help-modal-content">
                <div class="finder-help-modal-header">
                    <h3>Finder Help Guide</h3>
                    <button class="finder-help-modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="finder-help-modal-body">
                    <h4>How to Find the Perfect Space</h4>
                    <ul>
                        <li><strong>Use Keywords:</strong> Search by city, district, or specific features</li>
                        <li><strong>Filter by Category:</strong> Narrow down by property type</li>
                        <li><strong>Save Favorites:</strong> Click the heart icon to save listings</li>
                        <li><strong>Contact Owners:</strong> Use the contact button to reach out directly</li>
                        <li><strong>View Details:</strong> Each card shows price, location, and amenities</li>
                    </ul>
                    
                    <h4>Search Tips</h4>
                    <ul>
                        <li>Be specific with locations (e.g., "Thamel" instead of "Kathmandu")</li>
                        <li>Use category filters to find exactly what you need</li>
                        <li>Save frequent searches for quick access</li>
                        <li>Contact multiple owners to compare options</li>
                    </ul>
                </div>
                <div class="finder-help-modal-footer">
                    <button class="btn primary">Got it!</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add modal styles if not already added
        if (!document.querySelector('#finder-help-modal-styles')) {
            this.addFinderHelpModalStyles();
        }
        
        // Show modal
        setTimeout(() => {
            modal.classList.add('finder-help-modal-show');
        }, 100);
        
        // Close button
        modal.querySelector('.finder-help-modal-close').addEventListener('click', () => {
            this.hideFinderHelpModal(modal);
        });
        
        modal.querySelector('.finder-help-modal-footer .btn').addEventListener('click', () => {
            this.hideFinderHelpModal(modal);
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideFinderHelpModal(modal);
            }
        });
    }

    hideFinderHelpModal(modal) {
        modal.classList.remove('finder-help-modal-show');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    // Utility Methods
    clearSearch() {
        document.getElementById('searchKeyword').value = '';
        document.getElementById('filterCategory').value = '';
        this.performEnhancedSearch();
    }

    toggleSort() {
        this.showNotification('Sort feature coming soon!', 'info');
    }

    bindModalEvents() {
        const modal = document.getElementById('contactModal');
        const closeModal = document.getElementById('closeModal');
        const ownerName = document.getElementById('ownerName');
        const ownerPhone = document.getElementById('ownerPhone');

        document.querySelectorAll('.contact-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                ownerName.textContent = '👤 ' + btn.dataset.owner;
                ownerPhone.textContent = '📞 ' + btn.dataset.phone;
                modal.classList.add('active');
                this.trackEvent('contact_modal_opened', btn.dataset.owner);
            });
        });

        closeModal.addEventListener('click', () => modal.classList.remove('active'));
        modal.addEventListener('click', e => { 
            if (e.target === modal) modal.classList.remove('active'); 
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notificationEl = document.createElement('div');
        notificationEl.className = `finder-notification finder-notification-${type}`;
        notificationEl.innerHTML = `
            <div class="finder-notification-content">
                <div class="finder-notification-message">${message}</div>
                <button class="finder-notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notificationEl);
        
        // Add styles if not already added
        if (!document.querySelector('#finder-notification-styles')) {
            this.addFinderNotificationStyles();
        }
        
        // Show notification
        setTimeout(() => {
            notificationEl.classList.add('finder-notification-show');
        }, 100);
        
        // Auto hide after 4 seconds
        setTimeout(() => {
            this.hideFinderNotification(notificationEl);
        }, 4000);
        
        // Close button
        notificationEl.querySelector('.finder-notification-close').addEventListener('click', () => {
            this.hideFinderNotification(notificationEl);
        });
    }

    hideFinderNotification(notificationEl) {
        notificationEl.classList.remove('finder-notification-show');
        setTimeout(() => {
            if (notificationEl.parentNode) {
                notificationEl.parentNode.removeChild(notificationEl);
            }
        }, 300);
    }

    // Style Methods
    addSearchSuggestionStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .search-suggestions {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(20, 25, 35, 0.95);
                border: 1px solid var(--border-color);
                border-radius: 10px;
                margin-top: 5px;
                z-index: 1000;
                display: none;
                backdrop-filter: blur(10px);
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                max-height: 200px;
                overflow-y: auto;
            }
            
            .suggestion-group {
                padding: 0.5rem 1rem;
                font-size: 0.8rem;
                color: var(--primary);
                font-weight: 600;
                border-bottom: 1px solid rgba(255,255,255,0.1);
            }
            
            .suggestion-item {
                padding: 0.7rem 1rem;
                cursor: pointer;
                transition: background 0.2s;
            }
            
            .suggestion-item:hover {
                background: rgba(0,255,204,0.1);
            }
            
            .search-summary {
                grid-column: 1 / -1;
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                background: rgba(0,255,204,0.05);
                border-radius: 10px;
                margin-bottom: 1rem;
            }
            
            .result-actions {
                display: flex;
                gap: 0.5rem;
            }
        `;
        document.head.appendChild(style);
    }

    addFavoritesStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .listing-actions {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .favorite-btn {
                background: none;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                font-size: 1.1rem;
                transition: all 0.3s;
                padding: 0.3rem;
                border-radius: 50%;
            }
            
            .favorite-btn:hover {
                color: #ff4757;
                transform: scale(1.1);
            }
            
            .favorite-btn.favorited {
                color: #ff4757;
            }
            
            .favorite-btn.favorited:hover {
                color: var(--text-muted);
            }
        `;
        document.head.appendChild(style);
    }

    addFinderNotificationStyles() {
        const style = document.createElement('style');
        style.id = 'finder-notification-styles';
        style.textContent = `
            .finder-notification {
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
            
            .finder-notification-show {
                transform: translateX(-50%) translateY(0);
            }
            
            .finder-notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
            }
            
            .finder-notification-message {
                flex: 1;
                color: var(--text-light);
            }
            
            .finder-notification-close {
                background: none;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                font-size: 0.9rem;
            }
            
            .finder-notification-info {
                border-color: #00f5ff;
            }
            
            .finder-notification-success {
                border-color: #00ffcc;
            }
            
            .finder-notification-tip {
                border-color: #ffcc00;
            }
        `;
        document.head.appendChild(style);
    }

    addFinderHelpModalStyles() {
        const style = document.createElement('style');
        style.id = 'finder-help-modal-styles';
        style.textContent = `
            .finder-help-modal {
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
            
            .finder-help-modal-show {
                opacity: 1;
            }
            
            .finder-help-modal-content {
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
            
            .finder-help-modal-show .finder-help-modal-content {
                transform: scale(1);
            }
            
            .finder-help-modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid rgba(255,255,255,0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .finder-help-modal-header h3 {
                color: var(--primary);
                margin: 0;
            }
            
            .finder-help-modal-close {
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.2rem;
                cursor: pointer;
                transition: color 0.2s;
            }
            
            .finder-help-modal-close:hover {
                color: var(--text-light);
            }
            
            .finder-help-modal-body {
                padding: 1.5rem;
                color: var(--text-light);
            }
            
            .finder-help-modal-body h4 {
                color: var(--primary);
                margin: 1.5rem 0 1rem;
            }
            
            .finder-help-modal-body h4:first-child {
                margin-top: 0;
            }
            
            .finder-help-modal-body ul {
                padding-left: 1.5rem;
                margin-bottom: 1.5rem;
            }
            
            .finder-help-modal-body li {
                margin-bottom: 0.5rem;
                line-height: 1.5;
            }
            
            .finder-help-modal-footer {
                padding: 1.5rem;
                border-top: 1px solid rgba(255,255,255,0.1);
                text-align: right;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize the finder assistant when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.staynexFinderAssistant = new StayNexFinderAssistant();
    
    // Override the original loadListings function to use enhanced version
    window.loadListings = function(filterCategory = "", keyword = "") {
        staynexFinderAssistant.performEnhancedSearch();
    };
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StayNexFinderAssistant;
}