const pool = require('../config/database');

class Order {
    static async create(orderData) {
        const connection = await pool.getConnection();
        try {
            const [result] = await connection.query(
                'INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)',
                [orderData.user_id, orderData.total_price, 'pending']
            );
            return result.insertId;
        } finally {
            connection.release();
        }
    }

    static async addOrderItem(orderId, productId, quantity, price) {
        const connection = await pool.getConnection();
        try {
            await connection.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, productId, quantity, price]
            );
        } finally {
            connection.release();
        }
    }

    static async getUserOrders(userId) {
        const connection = await pool.getConnection();
        try {
            const [rows] = await connection.query(
                'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
                [userId]
            );
            return rows;
        } finally {
            connection.release();
        }
    }

    static async getOrderDetails(orderId) {
        const connection = await pool.getConnection();
        try {
            const [order] = await connection.query(
                'SELECT * FROM orders WHERE id = ?',
                [orderId]
            );
            const [items] = await connection.query(
                'SELECT oi.*, p.name, p.category FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?',
                [orderId]
            );
            return { order: order[0], items };
        } finally {
            connection.release();
        }
    }

    static async updateStatus(orderId, status) {
        const connection = await pool.getConnection();
        try {
            const [result] = await connection.query(
                'UPDATE orders SET status = ? WHERE id = ?',
                [status, orderId]
            );
            return result.affectedRows > 0;
        } finally {
            connection.release();
        }
    }
}

module.exports = Order;
