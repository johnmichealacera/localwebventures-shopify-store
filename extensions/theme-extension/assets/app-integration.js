/**
 * App Integration JavaScript
 * This file shows how your theme extension can communicate with your app
 * to fetch dynamic data and update the store appearance
 */

class AppIntegration {
  constructor() {
    this.appUrl = window.Shopify?.shop || '';
    this.apiEndpoint = '/apps/localwebventures-store/api';
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadDynamicContent();
    this.setupRealTimeUpdates();
  }

  /**
   * Setup event listeners for user interactions
   */
  setupEventListeners() {
    // Listen for product page loads
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.onPageLoad());
    } else {
      this.onPageLoad();
    }

    // Listen for cart updates
    document.addEventListener('cart:updated', () => this.onCartUpdate());
    
    // Listen for product form submissions
    document.addEventListener('submit', (e) => {
      if (e.target.matches('form[action*="/cart/add"]')) {
        this.onProductAdd(e);
      }
    });
  }

  /**
   * Handle page load events
   */
  onPageLoad() {
    const currentPage = this.getCurrentPage();
    
    switch (currentPage) {
      case 'product':
        this.loadProductData();
        break;
      case 'collection':
        this.loadCollectionData();
        break;
      case 'cart':
        this.loadCartData();
        break;
      case 'home':
        this.loadHomeData();
        break;
    }
  }

  /**
   * Handle cart updates
   */
  onCartUpdate() {
    this.updateCartBadges();
    this.updateRecommendations();
  }

  /**
   * Handle product additions to cart
   */
  onProductAdd(event) {
    const formData = new FormData(event.target);
    const productId = formData.get('id');
    
    // Track product interaction for recommendations
    this.trackProductInteraction(productId, 'add_to_cart');
    
    // Update related products
    setTimeout(() => this.updateRelatedProducts(productId), 1000);
  }

  /**
   * Load dynamic product data
   */
  async loadProductData() {
    const productId = this.getProductId();
    if (!productId) return;

    try {
      // Fetch product-specific data from your app
      const response = await this.fetchFromApp('/product-data', {
        product_id: productId,
        shop: this.appUrl
      });

      if (response.success) {
        this.updateProductBadges(response.data);
        this.updateProductRecommendations(response.data.recommendations);
        this.updateInventoryStatus(response.data.inventory);
      }
    } catch (error) {
      console.log('App integration: Could not load product data', error);
    }
  }

  /**
   * Load collection data
   */
  async loadCollectionData() {
    const collectionId = this.getCollectionId();
    if (!collectionId) return;

    try {
      const response = await this.fetchFromApp('/collection-data', {
        collection_id: collectionId,
        shop: this.appUrl
      });

      if (response.success) {
        this.updateCollectionFilters(response.data.filters);
        this.updateCollectionSorting(response.data.sorting);
      }
    } catch (error) {
      console.log('App integration: Could not load collection data', error);
    }
  }

  /**
   * Load cart data
   */
  async loadCartData() {
    try {
      const response = await this.fetchFromApp('/cart-data', {
        shop: this.appUrl
      });

      if (response.success) {
        this.updateCartRecommendations(response.data.recommendations);
        this.updateCartBadges(response.data.badges);
      }
    } catch (error) {
      console.log('App integration: Could not load cart data', error);
    }
  }

  /**
   * Load home page data
   */
  async loadHomeData() {
    try {
      const response = await this.fetchFromApp('/home-data', {
        shop: this.appUrl
      });

      if (response.success) {
        this.updateFeaturedProducts(response.data.featured);
        this.updatePromotionalBanners(response.data.banners);
      }
    } catch (error) {
      console.log('App integration: Could not load home data', error);
    }
  }

  /**
   * Update product badges based on app data
   */
  updateProductBadges(data) {
    const badgeContainers = document.querySelectorAll('.product-badge');
    
    badgeContainers.forEach(container => {
      // Update badge content based on app data
      if (data.badges && data.badges.length > 0) {
        const badge = data.badges.find(b => b.type === container.dataset.badgeType);
        if (badge) {
          container.textContent = badge.text;
          container.style.backgroundColor = badge.backgroundColor;
          container.style.color = badge.textColor;
        }
      }
    });
  }

  /**
   * Update product recommendations
   */
  updateProductRecommendations(recommendations) {
    const container = document.querySelector('.product-recommendations');
    if (!container || !recommendations) return;

    const grid = container.querySelector('.recommendations-grid');
    if (!grid) return;

    // Clear existing demo content
    grid.innerHTML = '';

    // Add real recommendations from your app
    recommendations.forEach(product => {
      const item = document.createElement('div');
      item.className = 'recommendation-item';
      item.style.cssText = 'text-align: center; padding: 10px;';
      
      item.innerHTML = `
        <div style="width: 100px; height: 100px; background: #f0f0f0; margin: 0 auto 10px; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
          <img src="${product.image || ''}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
        </div>
        <h4 style="margin: 0; font-size: 14px;">${product.title}</h4>
        <p style="margin: 5px 0; color: #666; font-size: 12px;">${product.price}</p>
        <a href="${product.url}" style="display: inline-block; padding: 5px 10px; background: #007acc; color: white; text-decoration: none; border-radius: 3px; font-size: 11px;">View</a>
      `;
      
      grid.appendChild(item);
    });
  }

  /**
   * Update inventory status
   */
  updateInventoryStatus(inventory) {
    if (!inventory) return;

    const stockElements = document.querySelectorAll('[data-inventory-status]');
    stockElements.forEach(element => {
      const productId = element.dataset.productId;
      const stockInfo = inventory.find(item => item.product_id === productId);
      
      if (stockInfo) {
        element.textContent = stockInfo.status;
        element.className = `inventory-status ${stockInfo.status.toLowerCase().replace(' ', '-')}`;
      }
    });
  }

  /**
   * Setup real-time updates
   */
  setupRealTimeUpdates() {
    // Poll for updates every 30 seconds
    setInterval(() => {
      this.checkForUpdates();
    }, 30000);

    // Listen for app messages (if using postMessage)
    window.addEventListener('message', (event) => {
      if (event.origin === this.appUrl) {
        this.handleAppMessage(event.data);
      }
    });
  }

  /**
   * Check for app updates
   */
  async checkForUpdates() {
    try {
      const response = await this.fetchFromApp('/check-updates', {
        shop: this.appUrl,
        last_check: this.lastUpdateCheck || Date.now()
      });

      if (response.success && response.data.has_updates) {
        this.loadDynamicContent();
        this.lastUpdateCheck = Date.now();
      }
    } catch (error) {
      // Silently handle update check errors
    }
  }

  /**
   * Handle messages from your app
   */
  handleAppMessage(data) {
    switch (data.type) {
      case 'inventory_update':
        this.updateInventoryStatus(data.inventory);
        break;
      case 'price_update':
        this.updatePrices(data.prices);
        break;
      case 'recommendation_update':
        this.updateProductRecommendations(data.recommendations);
        break;
    }
  }

  /**
   * Track user interactions for analytics
   */
  trackProductInteraction(productId, action) {
    // Send tracking data to your app
    this.fetchFromApp('/track', {
      product_id: productId,
      action: action,
      shop: this.appUrl,
      timestamp: Date.now()
    }).catch(() => {
      // Silently handle tracking errors
    });
  }

  /**
   * Fetch data from your app
   */
  async fetchFromApp(endpoint, data = {}) {
    try {
      const response = await fetch(`${this.apiEndpoint}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('App integration error:', error);
      throw error;
    }
  }

  /**
   * Utility methods
   */
  getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('/products/')) return 'product';
    if (path.includes('/collections/')) return 'collection';
    if (path.includes('/cart')) return 'cart';
    if (path === '/' || path === '/index') return 'home';
    return 'other';
  }

  getProductId() {
    const path = window.location.pathname;
    const match = path.match(/\/products\/([^\/]+)/);
    return match ? match[1] : null;
  }

  getCollectionId() {
    const path = window.location.pathname;
    const match = path.match(/\/collections\/([^\/]+)/);
    return match ? match[1] : null;
  }

  updateCartBadges() {
    // Update cart count badges
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      // Get cart count from Shopify's cart object or your app
      const count = window.Shopify?.cart?.item_count || 0;
      cartCount.textContent = count;
      cartCount.style.display = count > 0 ? 'block' : 'none';
    }
  }

  updateRecommendations() {
    // Update recommendations based on cart contents
    const cartItems = window.Shopify?.cart?.items || [];
    if (cartItems.length > 0) {
      this.loadCartData();
    }
  }

  updateRelatedProducts(productId) {
    // Update related products when a product is added to cart
    this.loadProductData();
  }
}

// Initialize the app integration when the page loads
if (typeof window !== 'undefined') {
  window.AppIntegration = new AppIntegration();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AppIntegration;
}
