// ===================================
// E-COMMERCE - LOCALSTORAGE WRAPPER
// Utility functions for data persistence
// ===================================

const Storage = {
    // Cart Management
    getCart() {
        const cart = localStorage.getItem('ecommerce_cart');
        return cart ? JSON.parse(cart) : [];
    },

    saveCart(cart) {
        localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
    },

    clearCart() {
        localStorage.removeItem('ecommerce_cart');
    },

    // User Management
    getUser() {
        const user = localStorage.getItem('ecommerce_user');
        return user ? JSON.parse(user) : null;
    },

    saveUser(user) {
        localStorage.setItem('ecommerce_user', JSON.stringify(user));
    },

    logout() {
        localStorage.removeItem('ecommerce_user');
    },

    isAuthenticated() {
        return this.getUser() !== null;
    },

    // Orders Management
    getOrders() {
        const orders = localStorage.getItem('ecommerce_orders');
        return orders ? JSON.parse(orders) : [];
    },

    saveOrder(order) {
        const orders = this.getOrders();
        orders.unshift(order); // Add to beginning
        localStorage.setItem('ecommerce_orders', JSON.stringify(orders));
    },

    // Wishlist Management
    getWishlist() {
        const wishlist = localStorage.getItem('ecommerce_wishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    },

    saveWishlist(wishlist) {
        localStorage.setItem('ecommerce_wishlist', JSON.stringify(wishlist));
    },

    // Generic get/set
    get(key) {
        const value = localStorage.getItem(`ecommerce_${key}`);
        return value ? JSON.parse(value) : null;
    },

    set(key, value) {
        localStorage.setItem(`ecommerce_${key}`, JSON.stringify(value));
    },

    remove(key) {
        localStorage.removeItem(`ecommerce_${key}`);
    },

    clear() {
        // Clear all ecommerce data
        Object.keys(localStorage)
            .filter(key => key.startsWith('ecommerce_'))
            .forEach(key => localStorage.removeItem(key));
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Storage;
}
