const fs = require('fs');
const path = require('path');

// Создаем папку для данных
const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'database.json');

// Инициализация базы данных
function initDatabase() {
  if (!fs.existsSync(dbPath)) {
    const initialData = {
      users: [],
      products: [],
      cartItems: [],
      orders: [],
      orderItems: [],
      lastUserId: 0,
      lastProductId: 0,
      lastOrderId: 0,
      lastCartItemId: 0
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  }
}

// Чтение данных
function readData() {
  initDatabase();
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
}

// Запись данных
function writeData(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

module.exports = {
  connect() {
    initDatabase();
    console.log('✅ JSON database connected successfully');
    console.log(`📁 Database file: ${dbPath}`);
    return true;
  },

  getDb() {
    return {
      read: readData,
      write: writeData
    };
  }
};
