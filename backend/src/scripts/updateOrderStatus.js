require('dotenv').config();
const db = require('../config/db');
const Order = require('../models/Order');

// Скрипт для автоматического обновления статусов заказов (симуляция)
async function updateOrderStatuses() {
  try {
    db.connect();
    console.log('Обновление статусов заказов...');

    const database = db.getDb();
    const data = database.read();
    
    // Обновляем заказы, которые еще не доставлены
    const statusFlow = ['pending', 'processing', 'packed', 'shipped', 'in_transit', 'delivered'];
    
    for (const order of data.orders) {
      if (order.status === 'cancelled' || order.status === 'delivered') {
        continue;
      }
      
      const currentIndex = statusFlow.indexOf(order.status);
      if (currentIndex === -1 || currentIndex === statusFlow.length - 1) {
        continue;
      }
      
      // Проверяем время с последнего обновления (симуляция)
      const lastUpdate = order.statusHistory && order.statusHistory.length > 0
        ? new Date(order.statusHistory[order.statusHistory.length - 1].date)
        : new Date(order.createdAt);
      
      const hoursSinceUpdate = (new Date() - lastUpdate) / (1000 * 60 * 60);
      
      // Обновляем статус каждые 2 часа (для демонстрации)
      if (hoursSinceUpdate >= 2) {
        Order.autoUpdateStatus(order.id);
        console.log(`Заказ #${order.id} обновлен: ${order.status} -> ${statusFlow[currentIndex + 1]}`);
      }
    }
    
    console.log('Обновление статусов завершено');
    process.exit(0);
  } catch (error) {
    console.error('Ошибка обновления статусов:', error);
    process.exit(1);
  }
}

updateOrderStatuses();
