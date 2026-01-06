# 🚀 БЫСТРЫЙ СТАРТ - Настройка MongoDB

## ❌ Проблема
Сервер запущен, но MongoDB не подключен. Нужно настроить базу данных.

---

## ✅ РЕШЕНИЕ 1: MongoDB Atlas (5 минут, БЕЗ УСТАНОВКИ)

### Шаг 1: Создайте аккаунт
1. Откройте: https://www.mongodb.com/cloud/atlas/register
2. Зарегистрируйтесь (бесплатно)
3. Создайте кластер (выберите **FREE** вариант M0)

### Шаг 2: Получите строку подключения
1. В панели Atlas нажмите **"Connect"**
2. Выберите **"Connect your application"**
3. Скопируйте строку (выглядит так: `mongodb+srv://user:pass@cluster.mongodb.net/`)

### Шаг 3: Настройте доступ
1. В Atlas перейдите в **"Network Access"**
2. Нажмите **"Add IP Address"**
3. Выберите **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Нажмите **"Confirm"**

### Шаг 4: Создайте файл .env
Создайте файл `backend/.env` со следующим содержимым:

```
PORT=3000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/panto?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**ВАЖНО:** Замените:
- `USERNAME` - ваш username из строки подключения
- `PASSWORD` - ваш password из строки подключения  
- `CLUSTER` - ваш cluster адрес

**Пример:**
```
MONGODB_URI=mongodb+srv://myuser:mypass123@cluster0.abc123.mongodb.net/panto?retryWrites=true&w=majority
```

### Шаг 5: Перезапустите сервер
Сервер автоматически перезапустится (nodemon) и подключится к MongoDB!

---

## ✅ РЕШЕНИЕ 2: Локальная установка MongoDB

### Windows:
1. Скачайте: https://www.mongodb.com/try/download/community
2. Установите (выберите "Complete")
3. ✅ Отметьте "Install MongoDB as a Service"
4. MongoDB запустится автоматически

### Проверка:
```powershell
Get-Service MongoDB
```

Если не запущен:
```powershell
Start-Service MongoDB
```

### Перезапустите сервер - должно заработать!

---

## 🧪 Проверка работы

После настройки вы должны увидеть:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:3000
```

### Инициализируйте тестовые данные:
```powershell
cd backend
npm run init:products
```

---

## 💡 Рекомендация

**Используйте MongoDB Atlas** - это быстрее и проще, не требует установки!
