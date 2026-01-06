const db = require('../config/db');

// Инициализация базы данных
db.connect();

const database = db.getDb();
const data = database.read();

// Обновляем товары с новыми изображениями
const products = [
  {
    id: 1,
    title: 'Купальник "Звезда"',
    price: 8500,
    category: 'leotard',
    image: './img/products/shop.avif',
    description: 'Элегантный купальник для художественной гимнастики с блестками',
    rating: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Купальник "Элегант"',
    price: 7200,
    category: 'leotard',
    image: './img/products/shoppfds.avif',
    description: 'Классический купальник для выступлений',
    rating: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: 'Купальник "Вдохновение"',
    price: 9200,
    category: 'leotard',
    image: './img/products/shoppin.avif',
    description: 'Премиум купальник с ручной вышивкой',
    rating: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    title: 'Купальник "Грация"',
    price: 7800,
    category: 'leotard',
    image: './img/products/shopping.avif',
    description: 'Элегантный купальник для соревнований',
    rating: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    title: 'Купальник "Мечта"',
    price: 8800,
    category: 'leotard',
    image: './img/products/shosd.avif',
    description: 'Яркий купальник с оригинальным дизайном',
    rating: 5,
    createdAt: new Date().toISOString()
  }
];

// Всегда обновляем товары с новыми изображениями
data.products = products;
data.lastProductId = 5;
database.write(data);
console.log(`✅ Updated ${products.length} leotards with new images`);

console.log('✅ JSON database ready!');
process.exit(0);
