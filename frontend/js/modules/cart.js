// ===================================
// E-COMMERCE - CART MODULE
// Shopping cart management
// ===================================

const Cart = {
    // Initialize cart
    init() {
        this.updateCartCount();
        this.setupEventListeners();
    },

    // Get cart items
    getItems() {
        return Storage.getCart();
    },

    // Add item to cart
    addItem(productId, quantity = 1, size = null, color = null) {
        const product = ProductData.getProductById(productId);
        if (!product) {
            Utils.showNotification('Produit introuvable', 'error');
            return false;
        }

        const cart = this.getItems();

        // Check if item already exists with same size and color
        const existingItemIndex = cart.findIndex(item =>
            item.productId === productId &&
            item.size === size &&
            item.color === color
        );

        if (existingItemIndex > -1) {
            // Update quantity
            cart[existingItemIndex].quantity += quantity;
        } else {
            // Add new item
            cart.push({
                productId,
                quantity,
                size,
                color,
                addedAt: new Date().toISOString()
            });
        }

        Storage.saveCart(cart);
        this.updateCartCount();
        Utils.showNotification('Produit ajouté au panier', 'success');
        return true;
    },

    // Remove item from cart
    removeItem(productId, size = null, color = null) {
        let cart = this.getItems();
        cart = cart.filter(item =>
            !(item.productId === productId &&
                item.size === size &&
                item.color === color)
        );

        Storage.saveCart(cart);
        this.updateCartCount();
        Utils.showNotification('Produit retiré du panier', 'info');
    },

    // Update item quantity
    updateQuantity(productId, quantity, size = null, color = null) {
        const cart = this.getItems();
        const itemIndex = cart.findIndex(item =>
            item.productId === productId &&
            item.size === size &&
            item.color === color
        );

        if (itemIndex > -1) {
            if (quantity <= 0) {
                this.removeItem(productId, size, color);
            } else {
                cart[itemIndex].quantity = quantity;
                Storage.saveCart(cart);
                this.updateCartCount();
            }
        }
    },

    // Get cart with full product details
    getCartWithDetails() {
        const cart = this.getItems();
        return cart.map(item => {
            const product = ProductData.getProductById(item.productId);
            return {
                ...item,
                product
            };
        }).filter(item => item.product); // Filter out items with deleted products
    },

    // Calculate cart totals
    getCartTotals() {
        const items = this.getCartWithDetails();

        const subtotal = items.reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);

        const shipping = subtotal > 100 ? 0 : 5.99; // Free shipping over 100€
        const tax = subtotal * 0.20; // 20% VAT
        const total = subtotal + shipping + tax;

        return {
            subtotal,
            shipping,
            tax,
            total,
            itemCount: this.getItemCount()
        };
    },

    // Get total item count
    getItemCount() {
        const cart = this.getItems();
        return cart.reduce((count, item) => count + item.quantity, 0);
    },

    // Update cart count in UI
    updateCartCount() {
        const count = this.getItemCount();
        const cartCountElements = document.querySelectorAll('.cart-count');

        cartCountElements.forEach(element => {
            element.textContent = count;
            element.style.display = count > 0 ? 'flex' : 'none';
        });
    },

    // Clear cart
    clearCart() {
        Storage.clearCart();
        this.updateCartCount();
        Utils.showNotification('Panier vidé', 'info');
    },

    // Setup event listeners
    setupEventListeners() {
        // Listen for storage changes (cart updates from other tabs)
        window.addEventListener('storage', (e) => {
            if (e.key === 'ecommerce_cart') {
                this.updateCartCount();
            }
        });
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Cart.init());
} else {
    Cart.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Cart;
}
