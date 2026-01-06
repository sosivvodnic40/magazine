const Order = require('../models/Order');
const User = require('../models/User');

exports.createOrder = async (req, res) => {
  try {
    const cart = await User.getCart(req.user.id);
    
    if (cart.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const total = cart.reduce(
      (sum, item) => {
        if (!item.product) return sum;
        return sum + item.product.price * item.quantity;
      },
      0
    );

    const orderItems = cart.map(item => ({
      product_id: typeof item.product._id === 'string' ? parseInt(item.product._id) : item.product._id,
      quantity: item.quantity,
      price: item.product.price
    }));

    const order = Order.create({
      user_id: req.user.id,
      items: orderItems,
      total
    });

    // Очищаем корзину
    await User.clearCart(req.user.id);

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = Order.findByUserId(req.user.id);
    // Фильтруем только null значения, но не фильтруем по количеству товаров
    const validOrders = orders.filter(order => {
      return order !== null && 
             order !== undefined && 
             order._id &&
             order.items && 
             Array.isArray(order.items);
    });
    
    console.log(`Found ${validOrders.length} orders for user ${req.user.id}`);
    res.json(validOrders);
  } catch (error) {
    console.error('Error in getMyOrders:', error);
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
};

exports.cancelOrder = async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const order = Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Проверяем, что заказ принадлежит пользователю
    if (order.user !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    // Проверяем, можно ли отменить заказ
    if (order.status === 'cancelled') {
      return res.status(400).json({ message: 'Order already cancelled' });
    }
    
    if (order.status === 'delivered') {
      return res.status(400).json({ message: 'Cannot cancel delivered order' });
    }
    
    // Отменяем заказ
    const updatedOrder = Order.updateStatus(orderId, 'cancelled');
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling order', error: error.message });
  }
};
