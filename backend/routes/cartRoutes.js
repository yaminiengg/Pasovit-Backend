const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem
} = require('../controllers/cartController');

const router = express.Router();

// All cart endpoints require auth in this implementation (guest cart -> frontend localStorage)
router.get('/', protect, getCart);
router.post('/add', protect, addToCart);
router.put('/update', protect, updateCartItem);
router.delete('/remove/:itemId', protect, removeCartItem);

module.exports = router;
