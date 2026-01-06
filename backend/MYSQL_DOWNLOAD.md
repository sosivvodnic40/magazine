# 📥 Где скачать MySQL

## 🚀 Вариант 1: Официальный MySQL Installer (РЕКОМЕНДУЕТСЯ)

### Ссылка для скачивания:
**https://dev.mysql.com/downloads/installer/**

### Шаги установки:

1. **Выберите версию:**
   - Нажмите "Download" рядом с **"mysql-installer-community"**
   - Выберите версию для Windows (обычно `mysql-installer-web-community-8.x.x.x.msi`)

2. **Установка:**
   - Запустите скачанный установщик
   - Выберите **"Developer Default"** или **"Server only"**
   - Нажмите "Next" и следуйте инструкциям

3. **Настройка:**
   - Выберите **"Standalone MySQL Server"**
   - Выберите **"Development Computer"** (для разработки)
   - Установите пароль для пользователя **root** (запомните его!)
   - Нажмите "Execute" для установки

4. **Проверка:**
   - MySQL установится как служба Windows
   - Автоматически запустится при загрузке системы

---

## 🎯 Вариант 2: XAMPP (Проще для начинающих)

### Ссылка:
**https://www.apachefriends.org/download.html**

### Преимущества:
- ✅ Включает MySQL + Apache + PHP
- ✅ Простая установка
- ✅ Готовый к использованию
- ✅ Визуальная панель управления

### Установка:
1. Скачайте XAMPP для Windows
2. Установите (обычно в `C:\xampp`)
3. Запустите **XAMPP Control Panel**
4. Нажмите **"Start"** рядом с MySQL
5. MySQL будет доступен на `localhost:3306`
6. По умолчанию пароль: **пустой** (можно оставить пустым)

### В .env файле используйте:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=panto
```

---

## 🐳 Вариант 3: Docker (Если установлен Docker)

### Команда:
```powershell
docker run --name mysql-panto -e MYSQL_ROOT_PASSWORD=yourpassword -e MYSQL_DATABASE=panto -p 3306:3306 -d mysql:8.0
```

### В .env файле:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=panto
```

---

## ✅ После установки

### Проверьте, что MySQL запущен:

**Через командную строку:**
```powershell
mysql --version
```

**Через службы Windows:**
```powershell
Get-Service MySQL*
```

**Или через XAMPP Control Panel** (если используете XAMPP)

---

## 🔧 Настройка проекта

После установки MySQL:

1. **Создайте .env файл:**
   ```powershell
   cd backend
   npm run setup:env
   ```
   Выберите вариант 2 (MySQL) и введите данные

2. **Инициализируйте базу данных:**
   ```powershell
   npm run init:db
   ```

3. **Добавьте тестовые данные:**
   ```powershell
   npm run init:products
   ```

4. **Запустите сервер:**
   ```powershell
   npm run dev
   ```

---

## 💡 Рекомендация

**Для начинающих:** Используйте **XAMPP** - это самый простой способ!

**Для разработчиков:** Используйте **MySQL Installer** - больше контроля и настроек.

---

## 🆘 Проблемы?

### "MySQL не запускается"
- Проверьте, что порт 3306 не занят другим приложением
- Убедитесь, что служба MySQL запущена

### "Access denied"
- Проверьте пароль в .env файле
- Для XAMPP пароль по умолчанию пустой

### "Can't connect to MySQL server"
- Убедитесь, что MySQL запущен
- Проверьте настройки в .env файле
