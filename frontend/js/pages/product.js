// ===================================
// E-COMMERCE - PRODUCT DETAIL PAGE
// Product detail functionality
// ===================================

let currentProduct = null;
let selectedSize = null;
let selectedColor = null;
let quantity = 1;

document.addEventListener('DOMContentLoaded', () => {
    loadProduct();
    setupQuantityControls();
    setupAddToCart();
});

// Load product from URL parameter
function loadProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = 'catalog.html';
        return;
    }

    currentProduct = ProductData.getProductById(productId);

    if (!currentProduct) {
        Utils.showNotification('Produit introuvable', 'error');
        setTimeout(() => window.location.href = 'catalog.html', 1500);
        return;
    }

    renderProduct();
    loadRelatedProducts();
}

// Render product details
function renderProduct() {
    const product = currentProduct;

    // Update page title and meta
    document.title = `${product.name} - StyleShop`;
    document.querySelector('meta[name="description"]').content = product.description;

    // Breadcrumb
    document.getElementById('breadcrumbProduct').textContent = product.name;

    // Category badge
    const categoryLabels = {
        'homme': 'Homme',
        'femme': 'Femme',
        'enfant': 'Enfant'
    };
    document.getElementById('categoryBadge').textContent = categoryLabels[product.category];

    // Title
    document.getElementById('productTitle').textContent = product.name;

    // Rating
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    document.getElementById('productStars').textContent = stars;
    document.getElementById('productReviews').textContent = `(${product.reviews} avis)`;

    // Price
    document.getElementById('currentPrice').textContent = Utils.formatPrice(product.price);

    if (product.originalPrice) {
        const originalPriceEl = document.getElementById('originalPrice');
        originalPriceEl.textContent = Utils.formatPrice(product.originalPrice);
        originalPriceEl.classList.remove('hidden');

        const discount = Utils.calculateDiscount(product.originalPrice, product.price);
        document.getElementById('discountBadge').innerHTML = `
      <span class="product-discount-badge">-${discount}%</span>
    `;
    }

    // Stock
    const stockEl = document.getElementById('stockStatus');
    if (product.stock > 0) {
        stockEl.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm3.5 5.5l-4.5 4.5-2-2" stroke="white" stroke-width="1.5" fill="none"/>
      </svg>
      <span>En stock (${product.stock} disponibles)</span>
    `;
    } else {
        stockEl.classList.add('out-of-stock');
        stockEl.innerHTML = '<span>Rupture de stock</span>';
    }

    // Images
    renderGallery();

    // Sizes
    renderSizes();

    // Colors
    renderColors();

    // Description
    document.getElementById('productDescription').textContent = product.description;
}

// Render image gallery
function renderGallery() {
    const mainImg = document.getElementById('mainImageImg');
    mainImg.src = currentProduct.images[0];
    mainImg.alt = currentProduct.name;

    const thumbnailsContainer = document.getElementById('thumbnails');
    thumbnailsContainer.innerHTML = currentProduct.images.map((img, index) => `
    <div class="product-thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${img}" alt="${currentProduct.name}">
    </div>
  `).join('');

    // Add click handlers to thumbnails
    thumbnailsContainer.querySelectorAll('.product-thumbnail').forEach(thumb => {
        thumb.addEventListener('click', () => {
            const index = parseInt(thumb.dataset.index);
            mainImg.src = currentProduct.images[index];

            thumbnailsContainer.querySelectorAll('.product-thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });
}

// Render size options
function renderSizes() {
    const container = document.getElementById('sizeOptions');
    container.innerHTML = currentProduct.sizes.map(size => `
    <div class="size-option" data-size="${size}">${size}</div>
  `).join('');

    // Select first size by default
    selectedSize = currentProduct.sizes[0];
    container.querySelector('.size-option').classList.add('active');

    // Add click handlers
    container.querySelectorAll('.size-option').forEach(option => {
        option.addEventListener('click', () => {
            selectedSize = option.dataset.size;
            container.querySelectorAll('.size-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
        });
    });
}

// Render color options
function renderColors() {
    const container = document.getElementById('colorOptions');
    container.innerHTML = currentProduct.colors.map(color => `
    <div class="color-option" data-color="${color}">${color}</div>
  `).join('');

    // Select first color by default
    selectedColor = currentProduct.colors[0];
    container.querySelector('.color-option').classList.add('active');

    // Add click handlers
    container.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', () => {
            selectedColor = option.dataset.color;
            container.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
        });
    });
}

// Setup quantity controls
function setupQuantityControls() {
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');

    decreaseBtn.addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        quantityInput.value = quantity;
    });

    increaseBtn.addEventListener('click', () => {
        const maxQty = currentProduct ? currentProduct.stock : 99;
        quantity = Math.min(maxQty, quantity + 1);
        quantityInput.value = quantity;
    });
}

// Setup add to cart
function setupAddToCart() {
    const addToCartBtn = document.getElementById('addToCartBtn');

    addToCartBtn.addEventListener('click', () => {
        if (!currentProduct) return;

        if (currentProduct.stock === 0) {
            Utils.showNotification('Ce produit est en rupture de stock', 'error');
            return;
        }

        if (!selectedSize) {
            Utils.showNotification('Veuillez sélectionner une taille', 'warning');
            return;
        }

        if (!selectedColor) {
            Utils.showNotification('Veuillez sélectionner une couleur', 'warning');
            return;
        }

        Cart.addItem(currentProduct.id, quantity, selectedSize, selectedColor);

        // Reset quantity
        quantity = 1;
        document.getElementById('quantity').value = 1;
    });
}

// Load related products
function loadRelatedProducts() {
    const relatedProducts = ProductData.getProductsByCategory(currentProduct.category)
        .filter(p => p.id !== currentProduct.id)
        .slice(0, 4);

    const container = document.getElementById('relatedProducts');
    container.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');

    // Add event listeners
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;

            const productId = card.dataset.productId;
            window.location.href = `product.html?id=${productId}`;
        });
    });

    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productId = btn.dataset.productId;
            const defaultSize = btn.dataset.defaultSize;
            const defaultColor = btn.dataset.defaultColor;

            Cart.addItem(productId, 1, defaultSize, defaultColor);
        });
    });
}

// Create product card (reuse from catalog)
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
