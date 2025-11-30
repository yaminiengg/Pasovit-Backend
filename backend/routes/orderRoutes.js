const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { createOrder, getOrderById, getUserOrders } = require('../controllers/orderController');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/:id', protect, getOrderById);
router.get('/', protect, getUserOrders);

module.exports = router;
