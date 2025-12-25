// ===================================
// E-COMMERCE - CHECKOUT PAGE
// Checkout functionality
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is authenticated
    if (!Auth.isAuthenticated()) {
        Utils.showNotification('Veuillez vous connecter pour continuer', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
        }, 1500);
        return;
    }

    // Check if cart is empty
    const cartItems = Cart.getItems();
    if (cartItems.length === 0) {
        Utils.showNotification('Votre panier est vide', 'warning');
        setTimeout(() => window.location.href = 'cart.html', 1500);
        return;
    }

    loadOrderSummary();
    prefillUserData();
    setupCheckoutForm();
});

// Load order summary
function loadOrderSummary() {
    const cartItems = Cart.getCartWithDetails();
    const container = document.getElementById('orderItems');

    container.innerHTML = cartItems.map(item => `
    <div class="order-summary-item">
      <div class="order-summary-image">
        <img src="${item.product.images[0]}" alt="${item.product.name}">
      </div>
      <div class="order-summary-details">
        <div class="order-summary-name">${item.product.name}</div>
        <div class="order-summary-meta">
          ${item.size ? `Taille: ${item.size}` : ''} ${item.color ? `• Couleur: ${item.color}` : ''} • Qté: ${item.quantity}
        </div>
        <div class="order-summary-price">${Utils.formatPrice(item.product.price * item.quantity)}</div>
      </div>
    </div>
  `).join('');

    // Update totals
    const totals = Cart.getCartTotals();
    document.getElementById('subtotal').textContent = Utils.formatPrice(totals.subtotal);
    document.getElementById('shipping').textContent = Utils.formatPrice(totals.shipping);
    document.getElementById('tax').textContent = Utils.formatPrice(totals.tax);
    document.getElementById('total').textContent = Utils.formatPrice(totals.total);
}

// Prefill user data
function prefillUserData() {
    const user = Auth.getCurrentUser();
    if (user) {
        document.getElementById('firstName').value = user.firstName || '';
        document.getElementById('lastName').value = user.lastName || '';
        document.getElementById('email').value = user.email || '';
        document.getElementById('phone').value = user.phone || '';
    }
}

// Setup checkout form
function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            postalCode: document.getElementById('postalCode').value,
            country: document.getElementById('country').value,
            paymentMethod: document.querySelector('input[name="payment"]:checked').value
        };

        // Create order
        const cartItems = Cart.getCartWithDetails();
        const totals = Cart.getCartTotals();

        const order = Orders.createOrder({
            customer: formData,
            items: cartItems,
            totals: totals
        });

        // Clear cart
        Cart.clearCart();

        // Redirect to confirmation
        window.location.href = `confirmation.html?orderId=${order.id}`;
    });
}
