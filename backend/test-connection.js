/**
 * Тест подключения к MySQL
 */
require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
  console.log('\n🔍 Тестирование подключения к MySQL...\n');
  console.log('Настройки:');
  console.log(`Host: ${process.env.DB_HOST || 'localhost'}`);
  console.log(`User: ${process.env.DB_USER || 'root'}`);
  console.log(`Password: ${process.env.DB_PASSWORD ? '***установлен***' : 'пустой'}`);
  console.log(`Database: ${process.env.DB_NAME || 'panto'}\n`);

  try {
    // Пробуем подключиться без указания базы данных
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });

    console.log('✅ Подключение к MySQL успешно!\n');

    // Проверяем существующие базы данных
    const [databases] = await connection.query('SHOW DATABASES');
    console.log('📊 Существующие базы данных:');
    databases.forEach(db => {
      console.log(`   - ${db.Database}`);
    });

    await connection.end();
    console.log('\n✅ Тест завершен успешно!');
    console.log('💡 Теперь можно запустить: npm run init:db\n');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Ошибка подключения:', error.message);
    console.log('\n💡 Возможные решения:');
    console.log('1. Убедитесь, что MySQL запущен');
    console.log('2. Проверьте пароль в файле .env');
    console.log('3. Для XAMPP пароль обычно пустой (DB_PASSWORD=)');
    console.log('4. Для MySQL Installer используйте пароль, который вы установили\n');
    process.exit(1);
  }
}

testConnection();
