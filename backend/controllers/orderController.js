const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const sendOrderEmail = require('../utils/sendEmail');
const User = require('../models/User');
const { clearCart } = require('./cartController');

exports.createOrder = async (req, res) => {
  try {
    // Accept items from body (guest checkout) or use logged-in user's cart
    let items = req.body.items;
    if (!items || items.length === 0) {
      // use logged-in user's cart
      const cart = await Cart.findOne({ user: req.user._id });
      if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
      items = cart.items.map(it => ({
        product: it.product,
        name: it.name,
        size: it.size,
        qty: it.qty,
        price: it.price,
        image: it.image
      }));
    }

    // Optional: validate stock
    for (const it of items) {
      const prod = await Product.findById(it.product);
      if (!prod) return res.status(404).json({ message: `Product ${it.name} not found` });
      if (prod.stock < it.qty) return res.status(400).json({ message: `Not enough stock for ${it.name}` });
      // reduce stock - optional but common
      prod.stock = prod.stock - it.qty;
      await prod.save();
    }

    const totalPrice = items.reduce((s, it) => s + it.price * it.qty, 0);

    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice,
      orderDate: Date.now(),
      status: 'Confirmed'
    });

    // Clear user's cart
    await clearCart(req.user._id);

    // Send confirmation email
    const user = await User.findById(req.user._id);
    try {
      await sendOrderEmail(order, user);
    } catch (emailErr) {
      console.error('Email send failed', emailErr);
    }

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    // ensure only owner or admin can see - simple owner check:
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
