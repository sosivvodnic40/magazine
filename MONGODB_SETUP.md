# Настройка MongoDB

## Проблема
Сервер не запускается из-за ошибки подключения к MongoDB:
```
MongoDB connection error: connect ECONNREFUSED 127.0.0.1:27017
```

## Решения

### Вариант 1: Установить и запустить MongoDB локально

#### Windows:
1. Скачайте MongoDB Community Server:
   - Перейдите на https://www.mongodb.com/try/download/community
   - Выберите Windows и скачайте установщик

2. Установите MongoDB:
   - Запустите установщик
   - Выберите "Complete" установку
   - Установите MongoDB как службу Windows

3. Проверьте, что MongoDB запущен:
   ```powershell
   # Проверьте службу MongoDB
   Get-Service MongoDB
   ```

4. Если служба не запущена, запустите её:
   ```powershell
   Start-Service MongoDB
   ```

#### Альтернативный способ (без установки как службы):
1. Создайте папку для данных: `C:\data\db`
2. Запустите MongoDB вручную:
   ```powershell
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath="C:\data\db"
   ```

### Вариант 2: Использовать MongoDB Atlas (облачный сервис)

1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Получите строку подключения
4. Создайте файл `backend/.env`:
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/panto
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

### Вариант 3: Использовать Docker

Если у вас установлен Docker:

```powershell
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Проверка подключения

После установки MongoDB, проверьте подключение:

```powershell
# Запустите сервер
cd backend
npm run dev
```

Вы должны увидеть:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:3000
```

## Быстрая проверка MongoDB

Откройте новый терминал и выполните:

```powershell
mongosh
```

Если MongoDB запущен, вы увидите приглашение MongoDB shell.

## Важно

- MongoDB должен быть запущен **до** запуска backend сервера
- Порт по умолчанию: 27017
- База данных будет создана автоматически при первом подключении
