require('dotenv').config();
const app = require('./src/app');
const db = require('./src/config/db');

// Подключаемся к БД
db.connect();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
});
