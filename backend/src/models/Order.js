const db = require('../config/db');

class Order {
  static create(orderData) {
    const database = db.getDb();
    const data = database.read();
    const { user_id, items, total } = orderData;
    
    data.lastOrderId++;
    const order = {
      id: data.lastOrderId,
      user_id: user_id,
      total: total,
      status: 'pending',
      statusHistory: [
        {
          status: 'pending',
          date: new Date().toISOString(),
          message: 'Заказ создан и ожидает обработки'
        }
      ],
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

  static findById(id) {
    const database = db.getDb();
    const data = database.read();
    const orderIdNum = typeof id === 'string' ? parseInt(id) : id;
    const order = data.orders.find(o => o.id === orderIdNum);
    
    if (!order) return null;
    
    // Убеждаемся, что у заказа есть статус
    if (!order.status) {
      order.status = 'pending';
      database.write(data);
    }
    
    const orderItems = data.orderItems.filter(oi => oi.order_id === orderIdNum);
    const products = data.products;
    
    const items = orderItems.map(item => {
      const productId = typeof item.product_id === 'string' ? parseInt(item.product_id) : item.product_id;
      // Ищем товар, сравнивая ID как числа
      const product = products.find(p => {
        const pId = typeof p.id === 'string' ? parseInt(p.id) : p.id;
        return pId === productId;
      });
      
      if (!product) {
        console.warn(`Product ${productId} not found for order ${orderIdNum}. Using fallback.`);
        // Возвращаем информацию из orderItems
        return {
          product: {
            _id: productId,
            title: 'Товар удален',
            price: item.price || 0,
            category: 'unknown',
            image: './img/products/chair-01.png',
            description: '',
            rating: 0
          },
          quantity: item.quantity
        };
      }
      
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
    });
    
    return {
      _id: order.id,
      user: order.user_id,
      items: items,
      total: order.total,
      status: order.status || 'pending',
      statusHistory: order.statusHistory || [],
      createdAt: order.createdAt,
      cancelledAt: order.cancelledAt || null
    };
  }

  static findByUserId(userId) {
    const database = db.getDb();
    const data = database.read();
    const userIdNum = typeof userId === 'string' ? parseInt(userId) : userId;
    
    // Обновляем заказы без статуса и истории
    let updated = false;
    data.orders.forEach(order => {
      if (!order.status) {
        order.status = 'pending';
        updated = true;
      }
      if (!order.statusHistory || order.statusHistory.length === 0) {
        order.statusHistory = [{
          status: order.status || 'pending',
          date: order.createdAt || new Date().toISOString(),
          message: 'Заказ создан и ожидает обработки'
        }];
        updated = true;
      }
    });
    if (updated) {
      database.write(data);
    }
    
    const orders = data.orders
      .filter(o => o.user_id === userIdNum)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    // findById синхронный
    const result = [];
    for (const order of orders) {
      try {
        const fullOrder = this.findById(order.id);
        if (fullOrder) {
          result.push(fullOrder);
        }
      } catch (error) {
        console.error(`Error loading order ${order.id}:`, error);
      }
    }
    return result;
  }

  static updateStatus(id, status, message = null) {
    const database = db.getDb();
    const data = database.read();
    const orderIdNum = typeof id === 'string' ? parseInt(id) : id;
    const orderIndex = data.orders.findIndex(o => o.id === orderIdNum);
    
    if (orderIndex === -1) return null;
    
    const statusMessages = {
      'pending': 'Заказ создан и ожидает обработки',
      'processing': 'Заказ обрабатывается',
      'packed': 'Заказ собран и готов к отправке',
      'shipped': 'Заказ отправлен',
      'in_transit': 'Заказ в пути',
      'delivered': 'Заказ доставлен',
      'cancelled': 'Заказ отменен'
    };
    
    data.orders[orderIndex].status = status;
    
    // Добавляем в историю статусов
    if (!data.orders[orderIndex].statusHistory) {
      data.orders[orderIndex].statusHistory = [];
    }
    
    data.orders[orderIndex].statusHistory.push({
      status: status,
      date: new Date().toISOString(),
      message: message || statusMessages[status] || 'Статус изменен'
    });
    
    if (status === 'cancelled') {
      data.orders[orderIndex].cancelledAt = new Date().toISOString();
    }
    
    database.write(data);
    return this.findById(orderIdNum);
  }
  
  // Автоматическое обновление статуса (симуляция процесса доставки)
  static autoUpdateStatus(id) {
    const database = db.getDb();
    const data = database.read();
    const orderIdNum = typeof id === 'string' ? parseInt(id) : id;
    const order = data.orders.find(o => o.id === orderIdNum);
    
    if (!order) return null;
    
    const statusFlow = ['pending', 'processing', 'packed', 'shipped', 'in_transit', 'delivered'];
    const currentIndex = statusFlow.indexOf(order.status);
    
    if (currentIndex === -1 || currentIndex === statusFlow.length - 1) {
      return this.findById(orderIdNum);
    }
    
    const nextStatus = statusFlow[currentIndex + 1];
    return this.updateStatus(orderIdNum, nextStatus);
  }
}

module.exports = Order;
