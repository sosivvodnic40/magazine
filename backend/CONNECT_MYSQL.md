# 🔌 Подключение к MySQL

## ✅ Что нужно для подключения:

### 1. Файл .env создан ✅
Файл `backend/.env` уже создан с настройками по умолчанию.

### 2. Настройте данные подключения:

Откройте файл `backend/.env` и измените при необходимости:

```
PORT=3000
DB_HOST=localhost          # Обычно localhost
DB_USER=root              # Обычно root
DB_PASSWORD=              # Ваш пароль MySQL (если установлен через MySQL Installer)
                          # Для XAMPP обычно пустой
DB_NAME=panto             # Имя базы данных
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Убедитесь, что MySQL запущен:

#### Если используете XAMPP:
- Откройте XAMPP Control Panel
- Нажмите "Start" рядом с MySQL
- Должен загореться зеленый индикатор

#### Если используете MySQL Installer:
- MySQL должен запускаться автоматически как служба
- Проверьте через: Панель управления → Службы → MySQL

### 4. Установите зависимости Node.js:

```powershell
cd backend
npm install
```

### 5. Инициализируйте базу данных:

```powershell
npm run init:db
```

Это создаст:
- Базу данных `panto`
- Все необходимые таблицы

### 6. Добавьте тестовые продукты:

```powershell
npm run init:products
```

### 7. Запустите сервер:

```powershell
npm run dev
```

Вы должны увидеть:
```
✅ MySQL connected successfully
🚀 Server running on http://localhost:3000
```

---

## 🔍 Проверка подключения

### Если видите ошибку "Access denied":
- Проверьте пароль в `.env` файле
- Для XAMPP пароль обычно пустой
- Для MySQL Installer - используйте пароль, который вы установили

### Если видите ошибку "Can't connect":
- Убедитесь, что MySQL запущен
- Проверьте, что порт 3306 не занят
- Попробуйте изменить `DB_HOST` на `127.0.0.1`

### Если видите ошибку "Unknown database":
- Запустите: `npm run init:db`

---

## 💡 Быстрая проверка

Попробуйте подключиться к MySQL через командную строку:

**Для XAMPP:**
```powershell
C:\xampp\mysql\bin\mysql.exe -u root
```

**Для MySQL Installer:**
```powershell
mysql -u root -p
```
(Введите пароль, если установлен)

Если подключение успешно - MySQL работает! ✅
