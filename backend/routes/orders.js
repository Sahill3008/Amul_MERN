const express = require('express');
const orderController = require('../controllers/orderController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, orderController.createOrder);
router.get('/', verifyToken, orderController.getUserOrders);
router.get('/:orderId', verifyToken, orderController.getOrderDetails);

module.exports = router;
