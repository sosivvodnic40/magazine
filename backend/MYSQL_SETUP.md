# Настройка MySQL для проекта Panto

## ✅ Проект переведен на MySQL!

Все модели и контроллеры обновлены для работы с MySQL вместо MongoDB.

---

## 🚀 Быстрый старт

### 1. Установите MySQL

#### Windows:
1. Скачайте MySQL Installer: https://dev.mysql.com/downloads/installer/
2. Выберите "MySQL Server" и установите
3. Запомните root пароль (или создайте нового пользователя)

#### Или используйте XAMPP/WAMP:
- XAMPP включает MySQL: https://www.apachefriends.org/
- WAMP включает MySQL: https://www.wampserver.com/

### 2. Установите зависимости

```powershell
cd backend
npm install
```

Это установит `mysql2` вместо `mongoose`.

### 3. Создайте файл .env

Создайте файл `backend/.env`:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ваш_пароль_mysql
DB_NAME=panto
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Или используйте скрипт:**
```powershell
npm run setup:env
```
Выберите вариант 2 (локальный MySQL)

### 4. Инициализируйте базу данных

```powershell
npm run init:db
```

Это создаст:
- Базу данных `panto`
- Все необходимые таблицы (users, products, cart_items, orders, order_items)

### 5. Инициализируйте тестовые продукты

```powershell
npm run init:products
```

### 6. Запустите сервер

```powershell
npm run dev
```

Вы должны увидеть:
```
✅ MySQL connected successfully
🚀 Server running on http://localhost:3000
```

---

## 📊 Структура базы данных

### Таблицы:
- **users** - пользователи
- **products** - товары
- **cart_items** - корзина (связь пользователь-товар)
- **orders** - заказы
- **order_items** - элементы заказа

---

## 🔧 Проблемы и решения

### "Access denied for user"
- Проверьте пароль в `.env`
- Убедитесь, что MySQL запущен

### "Unknown database 'panto'"
- Запустите: `npm run init:db`

### "Table doesn't exist"
- Запустите: `npm run init:db`

### Порт 3306 занят
- Измените порт в настройках MySQL или используйте другой порт в `.env`

---

## 💡 Альтернатива: Используйте XAMPP

Если не хотите устанавливать MySQL отдельно:

1. Установите XAMPP: https://www.apachefriends.org/
2. Запустите MySQL через панель XAMPP
3. В `.env` используйте:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=  (пустой пароль по умолчанию)
   ```

---

## ✅ Готово!

После настройки все API endpoints будут работать с MySQL!
