/**
 * Обновление .env файла
 */
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🔧 Настройка подключения к MySQL\n');
console.log('Текущий пароль в .env: speedfor123S!');
console.log('\nЕсли MySQL не подключается, попробуйте:\n');
console.log('1. Пустой пароль (для XAMPP)');
console.log('2. Другой пароль');
console.log('3. Убедитесь, что MySQL запущен\n');

rl.question('Введите пароль MySQL (или Enter для пустого): ', (password) => {
  const envContent = `PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=${password || ''}
DB_NAME=panto
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
`;

  const envPath = path.join(__dirname, '.env');
  
  try {
    fs.writeFileSync(envPath, envContent, 'utf8');
    console.log('\n✅ Файл .env обновлен!');
    console.log(`Пароль: ${password ? '***установлен***' : 'пустой'}\n`);
    console.log('Теперь попробуйте:');
    console.log('1. node test-connection.js (проверка подключения)');
    console.log('2. npm run init:db (инициализация базы)\n');
  } catch (error) {
    console.error('❌ Ошибка:', error.message);
  }
  
  rl.close();
});
