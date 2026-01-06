require('dotenv').config();
const db = require('../config/db');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function createAdmin() {
  try {
    db.connect();
    console.log('Подключение к базе данных...');

    const email = process.argv[2] || 'admin@admin.com';
    const password = process.argv[3] || 'admin123';

    // Проверяем, существует ли уже админ
    const existingAdmin = await User.findByEmail(email);
    if (existingAdmin) {
      console.log('⚠️  Администратор с таким email уже существует');
      console.log('Используйте другой email или удалите существующего пользователя');
      process.exit(1);
    }

    // Создаем админа
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await User.create({
      email,
      password: hashedPassword,
      name: 'Администратор',
      role: 'ADMIN'
    });

    console.log('✅ Администратор успешно создан!');
    console.log(`📧 Email: ${email}`);
    console.log(`🔑 Пароль: ${password}`);
    console.log(`👤 ID: ${admin.id}`);
    console.log('\n💡 Теперь вы можете войти в систему как администратор');
    console.log('   и получить доступ к админ панели: http://localhost:3000/admin.html');

    process.exit(0);
  } catch (error) {
    console.error('❌ Ошибка создания администратора:', error.message);
    process.exit(1);
  }
}

createAdmin();
