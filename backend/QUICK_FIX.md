# 🔧 Быстрое решение проблемы подключения

## ❌ Ошибка: "Access denied for user 'root'@'localhost'"

### Решение 1: Проверьте, запущен ли MySQL

#### Если используете XAMPP:
1. Откройте **XAMPP Control Panel**
2. Нажмите **"Start"** рядом с MySQL
3. Должен загореться **зеленый индикатор**

#### Если используете MySQL Installer:
1. Откройте **Панель управления** → **Службы**
2. Найдите **MySQL**
3. Убедитесь, что статус **"Выполняется"**

---

### Решение 2: Проверьте пароль

Попробуйте обновить пароль в `.env`:

```powershell
cd backend
node fix-env.js
```

Или откройте файл `backend/.env` и измените:

**Для XAMPP (обычно пустой пароль):**
```
DB_PASSWORD=
```

**Для MySQL Installer (ваш пароль):**
```
DB_PASSWORD=speedfor123S!
```

---

### Решение 3: Проверьте подключение

```powershell
cd backend
node test-connection.js
```

Это покажет, в чем проблема.

---

### Решение 4: Попробуйте другой пользователь

Если root не работает, создайте нового пользователя в MySQL:

1. Откройте MySQL командную строку или phpMyAdmin
2. Создайте пользователя:
   ```sql
   CREATE USER 'panto'@'localhost' IDENTIFIED BY 'panto123';
   GRANT ALL PRIVILEGES ON *.* TO 'panto'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. В `.env` измените:
   ```
   DB_USER=panto
   DB_PASSWORD=panto123
   ```

---

## ✅ После успешного подключения:

```powershell
npm run init:db      # Создать базу данных
npm run init:products # Добавить тестовые данные
npm run dev          # Запустить сервер
```
