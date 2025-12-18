const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class User {
    static async findById(id) {
        const connection = await pool.getConnection();
        try {
            const [rows] = await connection.query(
                'SELECT id, email, name, role FROM users WHERE id = ?',
                [id]
            );
            return rows[0];
        } finally {
            connection.release();
        }
    }

    static async findByEmail(email) {
        const connection = await pool.getConnection();
        try {
            const [rows] = await connection.query(
                'SELECT * FROM users WHERE email = ?',
                [email]
            );
            return rows[0];
        } finally {
            connection.release();
        }
    }

    static async create(userData) {
        const connection = await pool.getConnection();
        try {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            const [result] = await connection.query(
                'INSERT INTO users (email, name, password, role) VALUES (?, ?, ?, ?)',
                [userData.email, userData.name, hashedPassword, userData.role || 'user']
            );
            return result.insertId;
        } finally {
            connection.release();
        }
    }

    static async verifyPassword(password, hashedPassword) {
        return bcrypt.compare(password, hashedPassword);
    }

    static generateToken(user) {
        return jwt.sign(
            { id: user.id, role: user.role, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
    }
}

module.exports = User;
