// ===================================
// E-COMMERCE - AUTHENTICATION MODULE
// User authentication and session management
// ===================================

const Auth = {
    // Initialize auth
    init() {
        this.updateAuthUI();
        this.setupEventListeners();
    },

    // Register new user
    register(userData) {
        const { email, password, firstName, lastName, phone } = userData;

        // Validate inputs
        if (!Utils.validateEmail(email)) {
            Utils.showNotification('Email invalide', 'error');
            return false;
        }

        if (!Utils.validatePassword(password)) {
            Utils.showNotification(
                'Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre',
                'error'
            );
            return false;
        }

        // Check if user already exists (simple check)
        const existingUsers = Storage.get('users') || [];
        const userExists = existingUsers.some(u => u.email === email);

        if (userExists) {
            Utils.showNotification('Un compte existe déjà avec cet email', 'error');
            return false;
        }

        // Create new user
        const newUser = {
            id: Utils.generateId(),
            email,
            password: btoa(password), // Simple encoding (NOT secure for production)
            firstName,
            lastName,
            phone,
            createdAt: new Date().toISOString(),
            addresses: []
        };

        // Save user to users list
        existingUsers.push(newUser);
        Storage.set('users', existingUsers);

        // Auto login
        this.login(email, password);

        Utils.showNotification('Compte créé avec succès !', 'success');
        return true;
    },

    // Login user
    login(email, password) {
        const users = Storage.get('users') || [];
        const user = users.find(u =>
            u.email === email &&
            u.password === btoa(password)
        );

        if (!user) {
            Utils.showNotification('Email ou mot de passe incorrect', 'error');
            return false;
        }

        // Create session (remove password from session)
        const { password: _, ...userSession } = user;
        Storage.saveUser(userSession);

        this.updateAuthUI();
        Utils.showNotification(`Bienvenue ${user.firstName} !`, 'success');

        return true;
    },

    // Logout user
    logout() {
        Storage.logout();
        this.updateAuthUI();
        Utils.showNotification('Déconnexion réussie', 'info');

        // Redirect to home if on protected page
        if (this.isProtectedPage()) {
            window.location.href = '/index.html';
        }
    },

    // Get current user
    getCurrentUser() {
        return Storage.getUser();
    },

    // Check if user is authenticated
    isAuthenticated() {
        return Storage.isAuthenticated();
    },

    // Check if current page is protected
    isProtectedPage() {
        const protectedPages = ['/pages/account.html', '/pages/orders.html', '/pages/checkout.html'];
        return protectedPages.some(page => window.location.pathname.includes(page));
    },

    // Protect page (redirect if not authenticated)
    protectPage() {
        if (!this.isAuthenticated()) {
            Utils.showNotification('Veuillez vous connecter pour accéder à cette page', 'warning');
            setTimeout(() => {
                window.location.href = '/pages/login.html?redirect=' + encodeURIComponent(window.location.pathname);
            }, 1500);
        }
    },

    // Update user profile
    updateProfile(updates) {
        const user = this.getCurrentUser();
        if (!user) return false;

        const updatedUser = { ...user, ...updates };
        Storage.saveUser(updatedUser);

        // Also update in users list
        const users = Storage.get('users') || [];
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex > -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            Storage.set('users', users);
        }

        Utils.showNotification('Profil mis à jour', 'success');
        return true;
    },

    // Add address
    addAddress(address) {
        const user = this.getCurrentUser();
        if (!user) return false;

        if (!user.addresses) user.addresses = [];

        const newAddress = {
            id: Utils.generateId(),
            ...address,
            createdAt: new Date().toISOString()
        };

        user.addresses.push(newAddress);
        this.updateProfile({ addresses: user.addresses });

        return newAddress;
    },

    // Update auth UI elements
    updateAuthUI() {
        const user = this.getCurrentUser();
        const isAuth = this.isAuthenticated();

        // Update auth links
        const authLinks = document.querySelectorAll('.auth-link');
        const userLinks = document.querySelectorAll('.user-link');

        authLinks.forEach(link => {
            link.style.display = isAuth ? 'none' : 'block';
        });

        userLinks.forEach(link => {
            link.style.display = isAuth ? 'block' : 'none';
        });

        // Update user name displays
        if (user) {
            const userNameElements = document.querySelectorAll('.user-name');
            userNameElements.forEach(element => {
                element.textContent = user.firstName;
            });
        }
    },

    // Setup event listeners
    setupEventListeners() {
        // Listen for storage changes (auth updates from other tabs)
        window.addEventListener('storage', (e) => {
            if (e.key === 'ecommerce_user') {
                this.updateAuthUI();

                // Redirect if logged out on protected page
                if (!this.isAuthenticated() && this.isProtectedPage()) {
                    window.location.href = '/pages/login.html';
                }
            }
        });
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Auth.init());
} else {
    Auth.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Auth;
}
