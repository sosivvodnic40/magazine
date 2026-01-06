# Panto Furniture Store - Backend API

Backend API для интернет-магазина мебели Panto.

## Технологии

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT для аутентификации
- bcryptjs для хеширования паролей

## Установка

1. Установите зависимости:
```bash
npm install
```

2. Убедитесь, что MongoDB запущен локально на порту 27017

3. (Опционально) Создайте файл `.env` в корне папки `backend`:
```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/panto
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

4. Инициализируйте базу данных тестовыми продуктами:
```bash
npm run init:products
```

## Запуск

### Режим разработки (с автоперезагрузкой):
```bash
npm run dev
```

### Продакшн режим:
```bash
npm start
```

Сервер запустится на `http://localhost:3000`

## API Endpoints

### Аутентификация

- `POST /api/auth/register` - Регистрация нового пользователя
  - Body: `{ email: string, password: string }`
  - Returns: `{ token: string, message: string }`

- `POST /api/auth/login` - Вход в систему
  - Body: `{ email: string, password: string }`
  - Returns: `{ token: string }`

### Продукты

- `GET /api/products` - Получить все продукты
  - Returns: `Array<Product>`

- `POST /api/products` - Создать продукт (требуется роль ADMIN)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ title: string, price: number, category: string, image: string, description?: string }`
  - Returns: `Product`

- `PUT /api/products/:id` - Обновить продукт (требуется роль ADMIN)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ title?: string, price?: number, category?: string, image?: string, description?: string }`
  - Returns: `Product`

- `DELETE /api/products/:id` - Удалить продукт (требуется роль ADMIN)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `204 No Content`

### Корзина

- `GET /api/cart` - Получить корзину пользователя
  - Headers: `Authorization: Bearer <token>`
  - Returns: `Array<CartItem>`

- `POST /api/cart/add` - Добавить товар в корзину
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ productId: string }`
  - Returns: `Array<CartItem>`

- `POST /api/cart/remove` - Удалить товар из корзины
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ productId: string }`
  - Returns: `Array<CartItem>`

### Заказы

- `POST /api/orders` - Создать заказ из корзины
  - Headers: `Authorization: Bearer <token>`
  - Returns: `Order`

- `GET /api/orders` - Получить все заказы пользователя
  - Headers: `Authorization: Bearer <token>`
  - Returns: `Array<Order>`

## Модели данных

### User
```javascript
{
  email: String (unique),
  password: String (hashed),
  role: String (default: 'USER'),
  cart: [{
    product: ObjectId (ref: Product),
    quantity: Number (default: 1)
  }]
}
```

### Product
```javascript
{
  title: String,
  price: Number,
  category: String,
  image: String,
  description: String (optional),
  rating: Number (default: 0),
  createdAt: Date
}
```

### Order
```javascript
{
  user: ObjectId (ref: User),
  items: [{
    product: ObjectId (ref: Product),
    quantity: Number
  }],
  total: Number,
  createdAt: Date
}
```

## Безопасность

- Пароли хешируются с помощью bcryptjs
- JWT токены используются для аутентификации
- Роли пользователей: USER (по умолчанию), ADMIN
- Валидация входных данных с помощью express-validator
