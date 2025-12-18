const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
    try {
        const { items } = req.body;
        const userId = req.userId;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'Order must contain items' });
        }

        let totalPrice = 0;
        for (let item of items) {
            const product = await Product.findById(item.product_id);
            if (!product) {
                return res.status(404).json({ message: `Product ${item.product_id} not found` });
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }
            totalPrice += product.price * item.quantity;
        }

        const orderId = await Order.create({ user_id: userId, total_price: totalPrice });

        for (let item of items) {
            const product = await Product.findById(item.product_id);
            await Order.addOrderItem(orderId, item.product_id, item.quantity, product.price);
            await Product.updateStock(item.product_id, item.quantity);
        }

        res.status(201).json({ message: 'Order created successfully', orderId, totalPrice });
    } catch (error) {
        res.status(500).json({ message: 'Error creating order', error: error.message });
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const userId = req.userId;
        const orders = await Order.getUserOrders(userId);
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};

exports.getOrderDetails = async (req, res) => {
    try {
        const { orderId } = req.params;
        const orderData = await Order.getOrderDetails(orderId);
        if (!orderData.order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(200).json(orderData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order details', error: error.message });
    }
};
