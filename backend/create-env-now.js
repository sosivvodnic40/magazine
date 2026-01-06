/**
 * Быстрое создание .env файла с паролем
 */
const fs = require('fs');
const path = require('path');

const envContent = `PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=speedfor123S!
DB_NAME=panto
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log('✅ Файл .env успешно создан!');
  console.log(`📁 Путь: ${envPath}\n`);
  console.log('📝 Содержимое:');
  console.log('─'.repeat(50));
  console.log(envContent);
  console.log('─'.repeat(50));
  console.log('\n✅ Пароль MySQL установлен: speedfor123S!');
  console.log('\n📋 Следующие шаги:');
  console.log('1. Убедитесь, что MySQL запущен');
  console.log('2. Запустите: npm run init:db');
  console.log('3. Запустите: npm run init:products');
  console.log('4. Запустите: npm run dev\n');
} catch (error) {
  console.error('❌ Ошибка при создании файла:', error.message);
}
