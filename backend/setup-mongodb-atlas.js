/**
 * Скрипт для помощи в настройке MongoDB Atlas
 * Запустите: node setup-mongodb-atlas.js
 */

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🚀 Настройка MongoDB Atlas для проекта Panto\n');
console.log('Этот скрипт поможет создать файл .env с настройками MongoDB Atlas\n');

console.log('📋 Инструкция:');
console.log('1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas/register');
console.log('2. Создайте бесплатный кластер (M0)');
console.log('3. Получите строку подключения в разделе "Connect" -> "Connect your application"');
console.log('4. Введите данные ниже\n');

rl.question('Введите строку подключения MongoDB Atlas (mongodb+srv://...): ', (connectionString) => {
  if (!connectionString || !connectionString.startsWith('mongodb+srv://')) {
    console.log('❌ Неверный формат строки подключения');
    rl.close();
    return;
  }

  // Добавляем имя базы данных, если его нет
  let mongoUri = connectionString.trim();
  if (!mongoUri.includes('/panto')) {
    if (mongoUri.endsWith('/')) {
      mongoUri += 'panto?retryWrites=true&w=majority';
    } else {
      mongoUri += '/panto?retryWrites=true&w=majority';
    }
  }

  rl.question('Введите JWT секрет (или нажмите Enter для значения по умолчанию): ', (jwtSecret) => {
    const envContent = `PORT=3000
MONGODB_URI=${mongoUri}
JWT_SECRET=${jwtSecret || 'your-super-secret-jwt-key-change-this-in-production'}
`;

    const envPath = path.join(__dirname, '.env');
    
    fs.writeFileSync(envPath, envContent, 'utf8');
    
    console.log('\n✅ Файл .env создан успешно!');
    console.log(`📁 Путь: ${envPath}\n`);
    console.log('📝 Содержимое:');
    console.log(envContent);
    console.log('⚠️  ВАЖНО:');
    console.log('1. Убедитесь, что в MongoDB Atlas настроен Network Access (разрешен доступ с любого IP)');
    console.log('2. Перезапустите сервер: npm run dev\n');
    
    rl.close();
  });
});
