// ===================================
// E-COMMERCE - NAVIGATION COMPONENT
// Header and navigation functionality
// ===================================

const Navigation = {
    // Initialize navigation
    init() {
        this.createNavigation();
        this.setupEventListeners();
        this.updateCartCount();
    },

    // Create navigation HTML
    createNavigation() {
        const header = document.querySelector('header');
        if (!header) return;

        header.innerHTML = `
      <nav class="navbar">
        <div class="container">
          <div class="navbar-content">
            <!-- Logo -->
            <a href="/index.html" class="navbar-logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="6" fill="var(--color-primary)"/>
                <path d="M10 12h12M10 16h12M10 20h8" stroke="white" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span class="navbar-brand">StyleShop</span>
            </a>

            <!-- Mobile Menu Toggle -->
            <button class="navbar-toggle" aria-label="Toggle menu">
              <span></span>
              <span></span>
              <span></span>
            </button>

            <!-- Navigation Links -->
            <div class="navbar-menu">
              <ul class="navbar-nav">
                <li><a href="/index.html" class="nav-link">Accueil</a></li>
                <li class="nav-dropdown">
                  <a href="/pages/catalog.html" class="nav-link">Catalogue</a>
                  <div class="dropdown-menu">
                    <a href="/pages/catalog.html?category=homme" class="dropdown-item">Homme</a>
                    <a href="/pages/catalog.html?category=femme" class="dropdown-item">Femme</a>
                    <a href="/pages/catalog.html?category=enfant" class="dropdown-item">Enfant</a>
                  </div>
                </li>
                <li><a href="/pages/catalog.html?featured=true" class="nav-link">Nouveautés</a></li>
                <li><a href="#contact" class="nav-link">Contact</a></li>
              </ul>

              <!-- Right Side Actions -->
              <div class="navbar-actions">
                <!-- Search -->
                <button class="navbar-icon-btn" id="searchToggle" aria-label="Search">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                    <circle cx="8" cy="8" r="6" stroke-width="2"/>
                    <path d="M12.5 12.5L17 17" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>

                <!-- User Account -->
                <div class="nav-dropdown">
                  <button class="navbar-icon-btn" aria-label="Account">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                      <circle cx="10" cy="7" r="4" stroke-width="2"/>
                      <path d="M3 18c0-3.5 3-6 7-6s7 2.5 7 6" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </button>
                  <div class="dropdown-menu dropdown-menu-right">
                    <div class="auth-link">
                      <a href="/pages/login.html" class="dropdown-item">Connexion</a>
                      <a href="/pages/register.html" class="dropdown-item">Inscription</a>
                    </div>
                    <div class="user-link" style="display: none;">
                      <a href="/pages/account.html" class="dropdown-item">Mon Compte</a>
                      <a href="/pages/orders.html" class="dropdown-item">Mes Commandes</a>
                      <hr class="dropdown-divider">
                      <a href="#" class="dropdown-item" id="logoutBtn">Déconnexion</a>
                    </div>
                  </div>
                </div>

                <!-- Shopping Cart -->
                <a href="/pages/cart.html" class="navbar-icon-btn cart-btn">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                    <path d="M3 3h2l1.5 9h10l2-7H6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="8" cy="17" r="1.5" fill="currentColor"/>
                    <circle cx="15" cy="17" r="1.5" fill="currentColor"/>
                  </svg>
                  <span class="cart-count">0</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Search Bar (Hidden by default) -->
        <div class="navbar-search" id="navbarSearch">
          <div class="container">
            <form class="search-form" id="searchForm">
              <input 
                type="search" 
                class="search-input" 
                placeholder="Rechercher des produits..."
                id="searchInput"
                autocomplete="off"
              >
              <button type="submit" class="search-submit">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                  <circle cx="8" cy="8" r="6" stroke-width="2"/>
                  <path d="M12.5 12.5L17 17" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
              <button type="button" class="search-close" id="searchClose">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                  <path d="M5 5l10 10M15 5l-10 10" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </nav>
    `;
    },

    // Setup event listeners
    setupEventListeners() {
        // Mobile menu toggle
        const toggle = document.querySelector('.navbar-toggle');
        const menu = document.querySelector('.navbar-menu');

        if (toggle && menu) {
            toggle.addEventListener('click', () => {
                toggle.classList.toggle('active');
                menu.classList.toggle('active');
            });
        }

        // Search toggle
        const searchToggle = document.getElementById('searchToggle');
        const searchBar = document.getElementById('navbarSearch');
        const searchClose = document.getElementById('searchClose');
        const searchInput = document.getElementById('searchInput');

        if (searchToggle && searchBar) {
            searchToggle.addEventListener('click', () => {
                searchBar.classList.add('active');
                searchInput?.focus();
            });
        }

        if (searchClose && searchBar) {
            searchClose.addEventListener('click', () => {
                searchBar.classList.remove('active');
                searchInput.value = '';
            });
        }

        // Search form
        const searchForm = document.getElementById('searchForm');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const query = searchInput?.value.trim();
                if (query) {
                    window.location.href = `/pages/catalog.html?search=${encodeURIComponent(query)}`;
                }
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                Auth.logout();
            });
        }

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-dropdown')) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => {
                    menu.classList.remove('show');
                });
            }
        });

        // Dropdown toggles
        document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
            dropdown.addEventListener('click', (e) => {
                const menu = dropdown.querySelector('.dropdown-menu');
                if (menu) {
                    e.stopPropagation();
                    menu.classList.toggle('show');
                }
            });
        });
    },

    // Update cart count
    updateCartCount() {
        if (typeof Cart !== 'undefined') {
            Cart.updateCartCount();
        }
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Navigation.init());
} else {
    Navigation.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Navigation;
}
