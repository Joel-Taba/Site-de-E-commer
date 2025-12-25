/**
 * API Service Layer for Laravel Backend
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL = 'http://localhost:8002/api';

class ApiService {
    constructor() {
        this.token = localStorage.getItem('auth_token');
        this.rememberToken = localStorage.getItem('remember_token');
    }

    /**
     * Get authorization headers
     */
    getHeaders(includeAuth = false) {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };

        if (includeAuth && this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        return headers;
    }

    /**
     * Handle API response
     */
    async handleResponse(response) {
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Une erreur est survenue');
        }

        return data;
    }

    /**
     * Make API request
     */
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            ...options,
            headers: this.getHeaders(options.auth),
        };

        try {
            const response = await fetch(url, config);
            return await this.handleResponse(response);
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // ==================== AUTHENTICATION ====================

    /**
     * Register new user
     */
    async register(userData) {
        const response = await this.request('/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        });

        if (response.success && response.token) {
            this.setToken(response.token);
        }

        return response;
    }

    /**
     * Login user
     */
    async login(email, password, rememberMe = false) {
        const response = await this.request('/login', {
            method: 'POST',
            body: JSON.stringify({ email, password, remember_me: rememberMe }),
        });

        if (response.success && response.token) {
            this.setToken(response.token);

            if (response.remember_token) {
                localStorage.setItem('remember_token', response.remember_token);
            }
        }

        return response;
    }

    /**
     * Logout user
     */
    async logout() {
        try {
            await this.request('/logout', {
                method: 'POST',
                auth: true,
            });
        } finally {
            this.clearAuth();
        }
    }

    /**
     * Get authenticated user
     */
    async getUser() {
        return await this.request('/user', { auth: true });
    }

    /**
     * Update user profile
     */
    async updateProfile(profileData) {
        return await this.request('/user/profile', {
            method: 'PUT',
            body: JSON.stringify(profileData),
            auth: true,
        });
    }

    /**
     * Forgot password
     */
    async forgotPassword(email) {
        return await this.request('/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
    }

    /**
     * Reset password
     */
    async resetPassword(token, email, password, passwordConfirmation) {
        return await this.request('/reset-password', {
            method: 'POST',
            body: JSON.stringify({
                token,
                email,
                password,
                password_confirmation: passwordConfirmation,
            }),
        });
    }

    /**
     * Verify remember token for auto-login
     */
    async verifyRememberToken(token) {
        const response = await this.request('/verify-remember-token', {
            method: 'POST',
            body: JSON.stringify({ token }),
        });

        if (response.success && response.token) {
            this.setToken(response.token);
        }

        return response;
    }

    // ==================== PRODUCTS ====================

    /**
     * Get products with filters
     */
    async getProducts(filters = {}) {
        const params = new URLSearchParams();

        Object.keys(filters).forEach(key => {
            if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
                if (Array.isArray(filters[key])) {
                    filters[key].forEach(value => params.append(`${key}[]`, value));
                } else {
                    params.append(key, filters[key]);
                }
            }
        });

        const queryString = params.toString();
        const endpoint = queryString ? `/products?${queryString}` : '/products';

        return await this.request(endpoint);
    }

    /**
     * Get single product
     */
    async getProduct(id) {
        return await this.request(`/products/${id}`);
    }

    /**
     * Create product (admin)
     */
    async createProduct(productData) {
        return await this.request('/products', {
            method: 'POST',
            body: JSON.stringify(productData),
            auth: true,
        });
    }

    /**
     * Update product (admin)
     */
    async updateProduct(id, productData) {
        return await this.request(`/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(productData),
            auth: true,
        });
    }

    /**
     * Delete product (admin)
     */
    async deleteProduct(id) {
        return await this.request(`/products/${id}`, {
            method: 'DELETE',
            auth: true,
        });
    }

    // ==================== CART ====================

    /**
     * Get user's cart
     */
    async getCart() {
        return await this.request('/cart', { auth: true });
    }

    /**
     * Add item to cart
     */
    async addToCart(productId, quantity, size = null, color = null) {
        return await this.request('/cart', {
            method: 'POST',
            body: JSON.stringify({ product_id: productId, quantity, size, color }),
            auth: true,
        });
    }

    /**
     * Update cart item quantity
     */
    async updateCartItem(cartItemId, quantity) {
        return await this.request(`/cart/${cartItemId}`, {
            method: 'PUT',
            body: JSON.stringify({ quantity }),
            auth: true,
        });
    }

    /**
     * Remove item from cart
     */
    async removeFromCart(cartItemId) {
        return await this.request(`/cart/${cartItemId}`, {
            method: 'DELETE',
            auth: true,
        });
    }

    /**
     * Clear entire cart
     */
    async clearCart() {
        return await this.request('/cart', {
            method: 'DELETE',
            auth: true,
        });
    }

    // ==================== ORDERS ====================

    /**
     * Get user's orders
     */
    async getOrders() {
        return await this.request('/orders', { auth: true });
    }

    /**
     * Get single order
     */
    async getOrder(id) {
        return await this.request(`/orders/${id}`, { auth: true });
    }

    /**
     * Create order from cart
     */
    async createOrder(orderData) {
        return await this.request('/orders', {
            method: 'POST',
            body: JSON.stringify(orderData),
            auth: true,
        });
    }

    // ==================== TASKS (TP2) ====================

    /**
     * Get user's tasks
     */
    async getTasks() {
        return await this.request('/tasks', { auth: true });
    }

    /**
     * Get single task
     */
    async getTask(id) {
        return await this.request(`/tasks/${id}`, { auth: true });
    }

    /**
     * Create task
     */
    async createTask(taskData) {
        return await this.request('/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData),
            auth: true,
        });
    }

    /**
     * Update task
     */
    async updateTask(id, taskData) {
        return await this.request(`/tasks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(taskData),
            auth: true,
        });
    }

    /**
     * Mark task as complete
     */
    async completeTask(id) {
        return await this.request(`/tasks/${id}/complete`, {
            method: 'POST',
            auth: true,
        });
    }

    /**
     * Delete task
     */
    async deleteTask(id) {
        return await this.request(`/tasks/${id}`, {
            method: 'DELETE',
            auth: true,
        });
    }

    // ==================== BLOG POSTS (TP3) ====================

    /**
     * Get blog posts with search and pagination
     */
    async getPosts(search = '', page = 1, perPage = 10) {
        const params = new URLSearchParams({ page, per_page: perPage });
        if (search) params.append('search', search);

        return await this.request(`/posts?${params.toString()}`);
    }

    /**
     * Get single post by ID
     */
    async getPost(id) {
        return await this.request(`/posts/${id}`);
    }

    /**
     * Get post by slug
     */
    async getPostBySlug(slug) {
        return await this.request(`/posts/slug/${slug}`);
    }

    /**
     * Create blog post
     */
    async createPost(postData) {
        return await this.request('/posts', {
            method: 'POST',
            body: JSON.stringify(postData),
            auth: true,
        });
    }

    /**
     * Update blog post
     */
    async updatePost(id, postData) {
        return await this.request(`/posts/${id}`, {
            method: 'PUT',
            body: JSON.stringify(postData),
            auth: true,
        });
    }

    /**
     * Delete blog post
     */
    async deletePost(id) {
        return await this.request(`/posts/${id}`, {
            method: 'DELETE',
            auth: true,
        });
    }

    // ==================== HELPER METHODS ====================

    /**
     * Set authentication token
     */
    setToken(token) {
        this.token = token;
        localStorage.setItem('auth_token', token);
    }

    /**
     * Clear authentication
     */
    clearAuth() {
        this.token = null;
        localStorage.removeItem('auth_token');
        localStorage.removeItem('remember_token');
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!this.token;
    }

    /**
     * Auto-login with remember token
     */
    async autoLogin() {
        const rememberToken = localStorage.getItem('remember_token');

        if (rememberToken && !this.token) {
            try {
                await this.verifyRememberToken(rememberToken);
                return true;
            } catch (error) {
                console.error('Auto-login failed:', error);
                localStorage.removeItem('remember_token');
                return false;
            }
        }

        return false;
    }
}

// Create global API instance
const api = new ApiService();
