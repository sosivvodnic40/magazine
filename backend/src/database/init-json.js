const db = require('../config/db');

// Инициализация базы данных
db.connect();

const database = db.getDb();
const data = database.read();

// Добавляем тестовые продукты, если их нет
if (data.products.length === 0) {
  const products = [
    {
      id: 1,
      title: 'Sakarias Armchair',
      price: 392,
      category: 'chair',
      image: './img/products/chair-01.png',
      description: 'Comfortable and stylish armchair',
      rating: 4,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Baltsar Chair',
      price: 299,
      category: 'chair',
      image: './img/products/chair-02.png',
      description: 'Modern design chair',
      rating: 4,
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      title: 'Anjay Chair',
      price: 519,
      category: 'bed',
      image: './img/products/chair-03.png',
      description: 'Luxury bed frame',
      rating: 4,
      createdAt: new Date().toISOString()
    },
    {
      id: 4,
      title: 'Nyantuy Chair',
      price: 921,
      category: 'sofa',
      image: './img/products/chair-04.png',
      description: 'Elegant sofa for your living room',
      rating: 4,
      createdAt: new Date().toISOString()
    },
    {
      id: 5,
      title: 'Modern Lamp',
      price: 250,
      category: 'lamp',
      image: './img/products/chair-01.png',
      description: 'Contemporary lighting solution',
      rating: 5,
      createdAt: new Date().toISOString()
    },
    {
      id: 6,
      title: 'Comfort Bed',
      price: 650,
      category: 'bed',
      image: './img/products/chair-02.png',
      description: 'Comfortable bed for good sleep',
      rating: 5,
      createdAt: new Date().toISOString()
    },
    {
      id: 7,
      title: 'Luxury Sofa',
      price: 1200,
      category: 'sofa',
      image: './img/products/chair-03.png',
      description: 'Premium sofa set',
      rating: 5,
      createdAt: new Date().toISOString()
    },
    {
      id: 8,
      title: 'Desk Lamp',
      price: 180,
      category: 'lamp',
      image: './img/products/chair-04.png',
      description: 'Perfect for your workspace',
      rating: 4,
      createdAt: new Date().toISOString()
    }
  ];
  
  data.products = products;
  data.lastProductId = 8;
  database.write(data);
  console.log(`✅ Added ${products.length} test products`);
} else {
  console.log('✅ Database already initialized');
}

console.log('✅ JSON database ready!');
process.exit(0);
