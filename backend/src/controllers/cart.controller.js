const User = require('../models/User');
const Product = require('../models/Product');

exports.getCart = async (req, res) => {
  try {
    const cart = await User.getCart(req.user.id);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart', error: error.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    
    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    // Преобразуем ID в число для JSON базы
    const productIdNum = typeof productId === 'string' ? parseInt(productId) : productId;
    
    const product = await Product.findById(productIdNum);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const cart = await User.addToCart(req.user.id, productIdNum);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error adding to cart', error: error.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    
    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    // Преобразуем ID в число для JSON базы
    const productIdNum = typeof productId === 'string' ? parseInt(productId) : productId;

    const cart = await User.removeFromCart(req.user.id, productIdNum);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error removing from cart', error: error.message });
  }
};
