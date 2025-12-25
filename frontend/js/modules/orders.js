// ===================================
// E-COMMERCE - ORDERS MODULE
// Order management
// ===================================

const Orders = {
    // Create new order
    createOrder(orderData) {
        const order = {
            id: Utils.generateId(),
            date: new Date().toISOString(),
            status: 'confirmed',
            ...orderData
        };

        Storage.saveOrder(order);
        return order;
    },

    // Get all orders
    getAllOrders() {
        return Storage.getOrders();
    },

    // Get order by ID
    getOrderById(id) {
        const orders = this.getAllOrders();
        return orders.find(order => order.id === id);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Orders;
}
