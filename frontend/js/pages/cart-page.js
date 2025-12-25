// ===================================
// E-COMMERCE - CART PAGE SCRIPT
// Shopping cart page functionality
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  setupCartActions();
});

// Load cart items
function loadCart() {
  const cartItems = Cart.getCartWithDetails();
  const cartContainer = document.getElementById('cartContainer');
  const emptyCart = document.getElementById('emptyCart');
  const itemsList = document.getElementById('cartItemsList');

  if (cartItems.length === 0) {
    cartContainer?.classList.add('hidden');
    emptyCart?.classList.remove('hidden');
    return;
  }

  cartContainer?.classList.remove('hidden');
  emptyCart?.classList.add('hidden');

  // Render cart items
  if (itemsList) {
    itemsList.innerHTML = cartItems.map(item => createCartItem(item)).join('');
  }

  // Update summary
  updateCartSummary();

  // Setup item actions
  setupItemActions();
}

// Create cart item HTML
function createCartItem(item) {
  const { product, quantity, size, color } = item;
  const itemTotal = product.price * quantity;

  return `
    <div class="cart-item" data-product-id="${product.id}" data-size="${size}" data-color="${color}">
      <div class="cart-item-image">
        <img src="${product.images[0]}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
      </div>
      
      <div class="cart-item-details">
        <h3 class="cart-item-name">${product.name}</h3>
        <div class="cart-item-meta">
          ${size ? `<span>Taille: <strong>${size}</strong></span>` : ''}
          ${color ? `<span>Couleur: <strong>${color}</strong></span>` : ''}
        </div>
        <div class="cart-item-actions">
          <div class="quantity-selector">
            <button class="quantity-btn quantity-decrease" data-action="decrease">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                <path d="M4 8h8" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
            <input type="number" class="quantity-input" value="${quantity}" min="1" max="99" readonly>
            <button class="quantity-btn quantity-increase" data-action="increase">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                <path d="M8 4v8M4 8h8" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <button class="cart-item-remove" data-action="remove">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" style="display: inline; vertical-align: middle; margin-right: 4px;">
              <path d="M2 4h12M5 4V3a1 1 0 011-1h4a1 1 0 011 1v1M13 4v9a1 1 0 01-1 1H4a1 1 0 01-1-1V4" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            Retirer
          </button>
        </div>
      </div>
      
      <div class="cart-item-right">
        <div class="cart-item-price">${Utils.formatPrice(itemTotal)}</div>
      </div>
    </div>
  `;
}

// Setup item actions
function setupItemActions() {
  document.querySelectorAll('.cart-item').forEach(itemEl => {
    const productId = itemEl.dataset.productId;
    const size = itemEl.dataset.size;
    const color = itemEl.dataset.color;

    // Quantity buttons
    itemEl.querySelectorAll('.quantity-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const input = itemEl.querySelector('.quantity-input');
        let quantity = parseInt(input.value);

        if (action === 'increase') {
          quantity = Math.min(quantity + 1, 99);
        } else if (action === 'decrease') {
          quantity = Math.max(quantity - 1, 1);
        }

        input.value = quantity;
        Cart.updateQuantity(productId, quantity, size, color);
        updateCartSummary();
      });
    });

    // Remove button
    itemEl.querySelector('[data-action="remove"]')?.addEventListener('click', () => {
      if (confirm('Êtes-vous sûr de vouloir retirer cet article ?')) {
        Cart.removeItem(productId, size, color);
        itemEl.remove();

        // Check if cart is empty
        const remainingItems = document.querySelectorAll('.cart-item');
        if (remainingItems.length === 0) {
          loadCart();
        } else {
          updateCartSummary();
        }
      }
    });
  });
}

// Update cart summary
function updateCartSummary() {
  const totals = Cart.getCartTotals();

  document.getElementById('itemCount').textContent = totals.itemCount;
  document.getElementById('subtotal').textContent = Utils.formatPrice(totals.subtotal);
  document.getElementById('shipping').textContent = Utils.formatPrice(totals.shipping);
  document.getElementById('tax').textContent = Utils.formatPrice(totals.tax);
  document.getElementById('total').textContent = Utils.formatPrice(totals.total);

  // Update shipping note
  const shippingNote = document.getElementById('shippingNote');
  if (shippingNote) {
    if (totals.shipping === 0 && totals.subtotal > 0) {
      shippingNote.textContent = '✅ Livraison gratuite !';
      shippingNote.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
    } else if (totals.subtotal > 0) {
      const remaining = 100 - totals.subtotal;
      shippingNote.textContent = `Plus que ${Utils.formatPrice(remaining)} pour la livraison gratuite !`;
      shippingNote.style.backgroundColor = 'rgba(245, 158, 11, 0.1)';
    }
  }
}

// Setup cart actions
function setupCartActions() {
  // Clear cart
  document.getElementById('clearCart')?.addEventListener('click', () => {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      Cart.clearCart();
      loadCart();
    }
  });

  // Checkout button
  document.getElementById('checkoutBtn')?.addEventListener('click', (e) => {
    const cartItems = Cart.getItems();
    if (cartItems.length === 0) {
      e.preventDefault();
      Utils.showNotification('Votre panier est vide', 'warning');
    }
  });
}
