/**
 * Простой скрипт для создания .env файла
 * Запустите: node create-env.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🔧 Создание файла .env\n');
console.log('Выберите вариант:\n');
console.log('1. MongoDB Atlas (облачный)');
console.log('2. MySQL (локальный)\n');

rl.question('Ваш выбор (1 или 2): ', (choice) => {
  if (choice === '1') {
    console.log('\n📋 MongoDB Atlas настройка:\n');
    console.log('1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas/register');
    console.log('2. Создайте бесплатный кластер');
    console.log('3. Получите строку подключения в "Connect" -> "Connect your application"\n');
    
    rl.question('Вставьте строку подключения (mongodb+srv://...): ', (connectionString) => {
      if (!connectionString || !connectionString.trim()) {
        console.log('\n❌ Строка подключения не может быть пустой');
        rl.close();
        return;
      }

      let mongoUri = connectionString.trim();
      
      // Добавляем имя базы данных и параметры
      if (!mongoUri.includes('/panto')) {
        if (mongoUri.endsWith('/')) {
          mongoUri += 'panto?retryWrites=true&w=majority';
        } else if (mongoUri.includes('?')) {
          mongoUri = mongoUri.replace('?', '/panto?');
        } else {
          mongoUri += '/panto?retryWrites=true&w=majority';
        }
      }

      createEnvFile(mongoUri);
    });
  } else if (choice === '2') {
    console.log('\n📋 Локальный MySQL:\n');
    console.log('Убедитесь, что MySQL установлен и запущен\n');
    
    rl.question('MySQL host (localhost): ', (host) => {
      rl.question('MySQL user (root): ', (user) => {
        rl.question('MySQL password: ', (password) => {
          rl.question('Database name (panto): ', (dbName) => {
            createMySQLEnvFile({
              host: host || 'localhost',
              user: user || 'root',
              password: password || '',
              dbName: dbName || 'panto'
            });
          });
        });
      });
    });
  } else {
    console.log('\n❌ Неверный выбор');
    rl.close();
  }
});

function createEnvFile(mongoUri) {
  rl.question('JWT секрет (или Enter для значения по умолчанию): ', (jwtSecret) => {
    const envContent = `PORT=3000
MONGODB_URI=${mongoUri}
JWT_SECRET=${jwtSecret || 'your-super-secret-jwt-key-change-this-in-production'}
`;

    const envPath = path.join(__dirname, '.env');
    
    try {
      fs.writeFileSync(envPath, envContent, 'utf8');
      console.log('\n✅ Файл .env успешно создан!');
      console.log(`📁 Путь: ${envPath}\n`);
      console.log('📝 Содержимое:');
      console.log('─'.repeat(50));
      console.log(envContent);
      console.log('─'.repeat(50));
      console.log('\n🔄 Перезапустите сервер (nodemon сделает это автоматически)');
      console.log('💡 Вы должны увидеть: ✅ MongoDB connected successfully\n');
    } catch (error) {
      console.error('\n❌ Ошибка при создании файла:', error.message);
    }
    
    rl.close();
  });
}

function createMySQLEnvFile(config) {
  rl.question('JWT секрет (или Enter для значения по умолчанию): ', (jwtSecret) => {
    const envContent = `PORT=3000
DB_HOST=${config.host}
DB_USER=${config.user}
DB_PASSWORD=${config.password}
DB_NAME=${config.dbName}
JWT_SECRET=${jwtSecret || 'your-super-secret-jwt-key-change-this-in-production'}
`;

    const envPath = path.join(__dirname, '.env');
    
    try {
      fs.writeFileSync(envPath, envContent, 'utf8');
      console.log('\n✅ Файл .env успешно создан!');
      console.log(`📁 Путь: ${envPath}\n`);
      console.log('📝 Содержимое:');
      console.log('─'.repeat(50));
      console.log(envContent);
      console.log('─'.repeat(50));
      console.log('\n📋 Следующие шаги:');
      console.log('1. Убедитесь, что MySQL запущен');
      console.log('2. Запустите: npm run init:db (создаст базу данных и таблицы)');
      console.log('3. Запустите: npm run init:products (добавит тестовые товары)');
      console.log('4. Перезапустите сервер');
      console.log('💡 Вы должны увидеть: ✅ MySQL connected successfully\n');
    } catch (error) {
      console.error('\n❌ Ошибка при создании файла:', error.message);
    }
    
    rl.close();
  });
}
