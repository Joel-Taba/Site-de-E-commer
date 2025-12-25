// ===================================
// E-COMMERCE - HOMEPAGE SCRIPT
// Homepage functionality
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProducts();
  setupNewsletterForm();
});

// Load featured products
function loadFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;

  const featuredProducts = ProductData.getFeaturedProducts().slice(0, 4);

  if (featuredProducts.length === 0) {
    container.innerHTML = '<p class="text-center text-gray-500">Aucun produit vedette disponible</p>';
    return;
  }

  container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');

  // Add event listeners to "Add to Cart" buttons
  container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productId = btn.dataset.productId;
      const defaultSize = btn.dataset.defaultSize;
      const defaultColor = btn.dataset.defaultColor;

      Cart.addItem(productId, 1, defaultSize, defaultColor);
    });
  });

  // Add event listeners to product cards
  container.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't navigate if clicking on buttons
      if (e.target.closest('button')) return;

      const productId = card.dataset.productId;
      window.location.href = `/pages/product.html?id=${productId}`;
    });
  });
}

// Create product card HTML
function createProductCard(product) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount ?
    Utils.calculateDiscount(product.originalPrice, product.price) : 0;

  return `
    <div class="product-card" data-product-id="${product.id}" style="cursor: pointer;">
      ${hasDiscount ? `
        <div class="product-card-badge">
          <span class="badge badge-error">-${discountPercent}%</span>
        </div>
      ` : ''}
      
      <div class="product-card-img-wrapper">
        <img src="${product.images[0]}" alt="${product.name}" class="product-card-img" loading="lazy">
      </div>
      
      <div class="product-card-body">
        <div class="product-card-category">${getCategoryLabel(product.category)}</div>
        <h3 class="product-card-title">${product.name}</h3>
        
        <div class="product-card-price">
          <span class="product-card-price-current">${Utils.formatPrice(product.price)}</span>
          ${hasDiscount ? `
            <span class="product-card-price-old">${Utils.formatPrice(product.originalPrice)}</span>
          ` : ''}
        </div>
        
        <div class="product-card-rating">
          <span class="product-card-stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
          <span>(${product.reviews})</span>
        </div>
        
        <div class="product-card-actions">
          <button 
            class="btn btn-primary btn-full add-to-cart-btn"
            data-product-id="${product.id}"
            data-default-size="${product.sizes[0]}"
            data-default-color="${product.colors[0]}"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  `;
}

// Get category label
function getCategoryLabel(category) {
  const labels = {
    'homme': 'Homme',
    'femme': 'Femme',
    'enfant': 'Enfant'
  };
  return labels[category] || category;
}

// Setup newsletter form
function setupNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    if (!Utils.validateEmail(email)) {
      Utils.showNotification('Veuillez entrer une adresse email valide', 'error');
      return;
    }

    // Save to localStorage (simulation)
    const subscribers = Storage.get('newsletter_subscribers') || [];
    if (subscribers.includes(email)) {
      Utils.showNotification('Vous êtes déjà inscrit à notre newsletter', 'info');
    } else {
      subscribers.push(email);
      Storage.set('newsletter_subscribers', subscribers);
      Utils.showNotification('Merci pour votre inscription ! Vérifiez votre email pour votre code promo.', 'success');
      emailInput.value = '';
    }
  });
}
