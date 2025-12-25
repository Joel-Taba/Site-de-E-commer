// ===================================
// E-COMMERCE - CATALOG PAGE SCRIPT
// Product catalog with filtering and sorting
// ===================================

let currentFilters = {
    category: 'all',
    minPrice: null,
    maxPrice: null,
    sizes: [],
    colors: [],
    search: null
};

let currentSort = 'default';
let allProducts = [];
let filteredProducts = [];

document.addEventListener('DOMContentLoaded', () => {
    initializeCatalog();
    setupFilters();
    setupSort();
    setupMobileFilters();
    loadProducts();
});

// Initialize catalog based on URL parameters
function initializeCatalog() {
    const urlParams = new URLSearchParams(window.location.search);

    // Set category from URL
    const category = urlParams.get('category');
    if (category) {
        currentFilters.category = category;
        updateCatalogHeader(category);

        // Select the radio button
        const radio = document.querySelector(`input[name="category"][value="${category}"]`);
        if (radio) radio.checked = true;
    }

    // Set search from URL
    const search = urlParams.get('search');
    if (search) {
        currentFilters.search = search;
        updateCatalogHeader('search', search);
    }

    // Set featured filter
    const featured = urlParams.get('featured');
    if (featured === 'true') {
        updateCatalogHeader('featured');
    }
}

// Update catalog header based on filter
function updateCatalogHeader(type, value = '') {
    const title = document.getElementById('catalogTitle');
    const subtitle = document.getElementById('catalogSubtitle');
    const breadcrumb = document.getElementById('breadcrumbCategory');

    const headers = {
        'homme': {
            title: 'Collection Homme',
            subtitle: 'Découvrez notre sélection de vêtements pour homme',
            breadcrumb: 'Homme'
        },
        'femme': {
            title: 'Collection Femme',
            subtitle: 'Découvrez notre sélection de vêtements pour femme',
            breadcrumb: 'Femme'
        },
        'enfant': {
            title: 'Collection Enfant',
            subtitle: 'Découvrez notre sélection de vêtements pour enfant',
            breadcrumb: 'Enfant'
        },
        'search': {
            title: `Résultats pour "${value}"`,
            subtitle: 'Produits correspondant à votre recherche',
            breadcrumb: 'Recherche'
        },
        'featured': {
            title: 'Nouveautés',
            subtitle: 'Découvrez nos dernières nouveautés',
            breadcrumb: 'Nouveautés'
        }
    };

    const header = headers[type];
    if (header) {
        title.textContent = header.title;
        subtitle.textContent = header.subtitle;
        breadcrumb.textContent = header.breadcrumb;
    }
}

// Load products
function loadProducts() {
    allProducts = ProductData.getAllProducts();

    // Populate filter options
    populateSizeFilters();
    populateColorFilters();

    // Apply filters and render
    applyFilters();
}

// Populate size filters
function populateSizeFilters() {
    const container = document.getElementById('sizeFilters');
    if (!container) return;

    // Get all unique sizes
    const sizes = new Set();
    allProducts.forEach(product => {
        product.sizes.forEach(size => sizes.add(size));
    });

    container.innerHTML = Array.from(sizes).sort().map(size => `
    <label class="filter-option">
      <input type="checkbox" name="size" value="${size}">
      <span>${size}</span>
    </label>
  `).join('');
}

// Populate color filters
function populateColorFilters() {
    const container = document.getElementById('colorFilters');
    if (!container) return;

    // Get all unique colors
    const colors = new Set();
    allProducts.forEach(product => {
        product.colors.forEach(color => colors.add(color));
    });

    container.innerHTML = Array.from(colors).sort().map(color => `
    <label class="filter-option">
      <input type="checkbox" name="color" value="${color}">
      <span>${color}</span>
    </label>
  `).join('');
}

// Setup filters
function setupFilters() {
    // Category filter
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentFilters.category = e.target.value;
            applyFilters();
        });
    });

    // Price filters
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');

    if (minPrice) {
        minPrice.addEventListener('input', Utils.debounce(() => {
            currentFilters.minPrice = minPrice.value ? parseFloat(minPrice.value) : null;
            applyFilters();
        }, 500));
    }

    if (maxPrice) {
        maxPrice.addEventListener('input', Utils.debounce(() => {
            currentFilters.maxPrice = maxPrice.value ? parseFloat(maxPrice.value) : null;
            applyFilters();
        }, 500));
    }

    // Size filters (delegated event listener)
    document.addEventListener('change', (e) => {
        if (e.target.name === 'size') {
            updateArrayFilter('sizes', e.target.value, e.target.checked);
            applyFilters();
        }
    });

    // Color filters (delegated event listener)
    document.addEventListener('change', (e) => {
        if (e.target.name === 'color') {
            updateArrayFilter('colors', e.target.value, e.target.checked);
            applyFilters();
        }
    });

    // Clear filters
    document.getElementById('clearFilters')?.addEventListener('click', clearFilters);
    document.getElementById('clearFiltersBtn')?.addEventListener('click', clearFilters);
}

// Update array filter
function updateArrayFilter(filterName, value, checked) {
    if (checked) {
        if (!currentFilters[filterName].includes(value)) {
            currentFilters[filterName].push(value);
        }
    } else {
        currentFilters[filterName] = currentFilters[filterName].filter(v => v !== value);
    }
}

// Clear all filters
function clearFilters() {
    currentFilters = {
        category: 'all',
        minPrice: null,
        maxPrice: null,
        sizes: [],
        colors: [],
        search: null
    };

    // Reset form inputs
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.querySelectorAll('input[name="size"]:checked').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[name="color"]:checked').forEach(cb => cb.checked = false);

    // Update URL
    window.history.pushState({}, '', window.location.pathname);

    applyFilters();
}

// Setup sort
function setupSort() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });
}

// Apply filters
function applyFilters() {
    let products = [...allProducts];

    // Category filter
    if (currentFilters.category !== 'all') {
        products = products.filter(p => p.category === currentFilters.category);
    }

    // Price filter
    if (currentFilters.minPrice !== null) {
        products = products.filter(p => p.price >= currentFilters.minPrice);
    }
    if (currentFilters.maxPrice !== null) {
        products = products.filter(p => p.price <= currentFilters.maxPrice);
    }

    // Size filter
    if (currentFilters.sizes.length > 0) {
        products = products.filter(p =>
            p.sizes.some(size => currentFilters.sizes.includes(size))
        );
    }

    // Color filter
    if (currentFilters.colors.length > 0) {
        products = products.filter(p =>
            p.colors.some(color => currentFilters.colors.includes(color))
        );
    }

    // Search filter
    if (currentFilters.search) {
        const query = currentFilters.search.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }

    filteredProducts = products;
    renderProducts();
}

// Render products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    const productCount = document.getElementById('productCount');

    if (!grid) return;

    // Sort products
    let products = ProductData.sortProducts(filteredProducts, currentSort);

    // Update count
    if (productCount) {
        productCount.textContent = products.length;
    }

    // Show/hide no results
    if (products.length === 0) {
        grid.classList.add('hidden');
        noResults?.classList.remove('hidden');
        return;
    }

    grid.classList.remove('hidden');
    noResults?.classList.add('hidden');

    // Render products
    grid.innerHTML = products.map(product => createProductCard(product)).join('');

    // Add event listeners
    grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productId = btn.dataset.productId;
            const defaultSize = btn.dataset.defaultSize;
            const defaultColor = btn.dataset.defaultColor;

            Cart.addItem(productId, 1, defaultSize, defaultColor);
        });
    });

    // Add click to product cards
    grid.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;

            const productId = card.dataset.productId;
            window.location.href = `/pages/product.html?id=${productId}`;
        });
    });
}

// Create product card (reuse from home.js)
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

// Setup mobile filters
function setupMobileFilters() {
    const toggle = document.getElementById('filterToggle');
    const overlay = document.getElementById('filtersOverlay');
    const mobile = document.getElementById('filtersMobile');
    const close = document.getElementById('filtersMobileClose');

    if (!toggle || !overlay || !mobile || !close) return;

    // Clone desktop filters to mobile
    const desktopFilters = document.querySelector('.filters-sidebar');
    if (desktopFilters) {
        const filtersContent = desktopFilters.cloneNode(true);
        filtersContent.classList.remove('filters-sidebar', 'hide-mobile');
        mobile.appendChild(filtersContent);
    }

    // Open mobile filters
    toggle.addEventListener('click', () => {
        overlay.classList.add('active');
        mobile.classList.add('active');
    });

    // Close mobile filters
    const closeMobileFilters = () => {
        overlay.classList.remove('active');
        mobile.classList.remove('active');
    };

    close.addEventListener('click', closeMobileFilters);
    overlay.addEventListener('click', closeMobileFilters);
}
