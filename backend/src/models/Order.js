const db = require('../config/db');

class Order {
  static async create(orderData) {
    const database = db.getDb();
    const data = database.read();
    const { user_id, items, total } = orderData;
    
    data.lastOrderId++;
    const order = {
      id: data.lastOrderId,
      user_id: user_id,
      total: total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    data.orders.push(order);
    
    // Добавляем элементы заказа
    let lastOrderItemId = data.orderItems.length > 0 
      ? Math.max(...data.orderItems.map(oi => oi.id)) 
      : 0;
    
    items.forEach(item => {
      lastOrderItemId++;
      data.orderItems.push({
        id: lastOrderItemId,
        order_id: order.id,
        product_id: typeof item.product_id === 'string' ? parseInt(item.product_id) : item.product_id,
        quantity: item.quantity,
        price: item.price
      });
    });
    
    database.write(data);
    return this.findById(order.id);
  }

  static async findById(id) {
    const database = db.getDb();
    const data = database.read();
    const orderIdNum = typeof id === 'string' ? parseInt(id) : id;
    const order = data.orders.find(o => o.id === orderIdNum);
    
    if (!order) return null;
    
    const orderItems = data.orderItems.filter(oi => oi.order_id === orderIdNum);
    const products = data.products;
    
    return {
      _id: order.id,
      user: order.user_id,
      items: orderItems.map(item => {
        const productId = typeof item.product_id === 'string' ? parseInt(item.product_id) : item.product_id;
        const product = products.find(p => p.id === productId);
        if (!product) return null;
        return {
          product: {
            _id: product.id,
            title: product.title,
            price: product.price,
            category: product.category,
            image: product.image,
            description: product.description,
            rating: product.rating
          },
          quantity: item.quantity
        };
      }).filter(item => item !== null),
      total: order.total,
      status: order.status || 'pending',
      createdAt: order.createdAt,
      cancelledAt: order.cancelledAt || null
    };
  }

  static async findByUserId(userId) {
    const database = db.getDb();
    const data = database.read();
    const userIdNum = typeof userId === 'string' ? parseInt(userId) : userId;
    const orders = data.orders
      .filter(o => o.user_id === userIdNum)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    return orders.map(order => this.findById(order.id));
  }

  static async updateStatus(id, status) {
    const database = db.getDb();
    const data = database.read();
    const orderIdNum = typeof id === 'string' ? parseInt(id) : id;
    const orderIndex = data.orders.findIndex(o => o.id === orderIdNum);
    
    if (orderIndex === -1) return null;
    
    data.orders[orderIndex].status = status;
    if (status === 'cancelled') {
      data.orders[orderIndex].cancelledAt = new Date().toISOString();
    }
    
    database.write(data);
    return this.findById(orderIdNum);
  }
}

module.exports = Order;
