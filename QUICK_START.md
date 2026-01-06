# Быстрый старт - Настройка MongoDB

## 🚀 Вариант 1: MongoDB Atlas (РЕКОМЕНДУЕТСЯ - Без установки)

### Шаг 1: Создайте бесплатный аккаунт
1. Перейдите на https://www.mongodb.com/cloud/atlas/register
2. Зарегистрируйтесь (бесплатно)
3. Создайте бесплатный кластер (M0 - Free tier)

### Шаг 2: Получите строку подключения
1. В панели Atlas нажмите "Connect"
2. Выберите "Connect your application"
3. Скопируйте строку подключения (выглядит как: `mongodb+srv://username:password@cluster.mongodb.net/`)

### Шаг 3: Настройте проект
1. Создайте файл `backend/.env`:
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/panto?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```
2. Замените `username` и `password` на ваши данные из Atlas

### Шаг 4: Настройте сетевой доступ в Atlas
1. В Atlas перейдите в "Network Access"
2. Нажмите "Add IP Address"
3. Выберите "Allow Access from Anywhere" (0.0.0.0/0) для разработки

### Готово! Сервер должен подключиться к MongoDB Atlas

---

## 💻 Вариант 2: Локальная установка MongoDB

### Windows (установщик)

1. **Скачайте MongoDB:**
   - https://www.mongodb.com/try/download/community
   - Выберите: Windows, MSI, x64
   - Нажмите Download

2. **Установите:**
   - Запустите установщик
   - Выберите "Complete" установку
   - ✅ Отметьте "Install MongoDB as a Service"
   - ✅ Отметьте "Run service as Network Service user"
   - Установите в `C:\Program Files\MongoDB\Server\7.0\`

3. **Проверьте установку:**
   ```powershell
   Get-Service MongoDB
   ```

4. **Если служба не запущена:**
   ```powershell
   Start-Service MongoDB
   ```

5. **Проверьте подключение:**
   ```powershell
   mongosh
   ```
   Если видите приглашение MongoDB, значит всё работает!

### Готово! Перезапустите сервер:
```powershell
cd backend
npm run dev
```

---

## ✅ Проверка работы

После настройки MongoDB (любым способом), проверьте:

1. Сервер должен показать:
   ```
   ✅ MongoDB connected successfully
   🚀 Server running on http://localhost:3000
   ```

2. Откройте в браузере:
   - http://localhost:3000/api/products
   - Должен вернуться пустой массив `[]` (это нормально, если нет продуктов)

3. Инициализируйте тестовые продукты:
   ```powershell
   cd backend
   npm run init:products
   ```

---

## 🆘 Проблемы?

### "MongoDB connection failed"
- Проверьте, что MongoDB запущен (локально) или кластер активен (Atlas)
- Проверьте строку подключения в `.env`
- Для Atlas: проверьте Network Access (должен быть разрешен ваш IP)

### "Server will continue running, but database operations will fail"
- Это означает, что сервер работает, но БД недоступна
- Следуйте инструкциям выше для настройки MongoDB

### Порт 27017 занят
- Проверьте, не запущен ли другой экземпляр MongoDB
- Или используйте другой порт в настройках
