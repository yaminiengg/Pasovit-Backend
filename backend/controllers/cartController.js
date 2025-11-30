const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get cart for logged-in user
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) return res.json({ items: [] });
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add or update item in cart (for authenticated users)
exports.addToCart = async (req, res) => {
  try {
    const { productId, size, qty = 1 } = req.body;
    if (!productId || !size) return res.status(400).json({ message: 'productId and size required' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingIndex = cart.items.findIndex(it => it.product.toString() === productId && it.size === size);
    if (existingIndex >= 0) {
      cart.items[existingIndex].qty += Number(qty);
    } else {
      cart.items.push({
        product: product._id,
        name: product.name,
        size,
        qty,
        price: product.price,
        image: product.image
      });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { itemId, qty } = req.body;
    if (!itemId) return res.status(400).json({ message: 'itemId required' });

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.id(itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    item.qty = Number(qty);
    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items.id(itemId).remove();
    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Clear cart (used after order)
exports.clearCart = async (userId) => {
  await Cart.findOneAndDelete({ user: userId });
};
