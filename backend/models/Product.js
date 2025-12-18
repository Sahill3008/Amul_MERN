const pool = require('../config/database');

class Product {
    static async getAll() {
        const connection = await pool.getConnection();
        try {
            const [rows] = await connection.query(
                'SELECT * FROM products ORDER BY created_at DESC'
            );
            return rows;
        } finally {
            connection.release();
        }
    }

    static async findById(id) {
        const connection = await pool.getConnection();
        try {
            const [rows] = await connection.query(
                'SELECT * FROM products WHERE id = ?',
                [id]
            );
            return rows[0];
        } finally {
            connection.release();
        }
    }

    static async create(productData) {
        const connection = await pool.getConnection();
        try {
            const [result] = await connection.query(
                'INSERT INTO products (name, description, price, stock, category) VALUES (?, ?, ?, ?, ?)',
                [productData.name, productData.description, productData.price, productData.stock, productData.category]
            );
            return result.insertId;
        } finally {
            connection.release();
        }
    }

    static async update(id, productData) {
        const connection = await pool.getConnection();
        try {
            const [result] = await connection.query(
                'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category = ? WHERE id = ?',
                [productData.name, productData.description, productData.price, productData.stock, productData.category, id]
            );
            return result.affectedRows > 0;
        } finally {
            connection.release();
        }
    }

    static async delete(id) {
        const connection = await pool.getConnection();
        try {
            const [result] = await connection.query(
                'DELETE FROM products WHERE id = ?',
                [id]
            );
            return result.affectedRows > 0;
        } finally {
            connection.release();
        }
    }

    static async updateStock(id, quantity) {
        const connection = await pool.getConnection();
        try {
            const [result] = await connection.query(
                'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
                [quantity, id, quantity]
            );
            return result.affectedRows > 0;
        } finally {
            connection.release();
        }
    }
}

module.exports = Product;
