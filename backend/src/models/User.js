const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  static async findByEmail(email) {
    const database = db.getDb();
    const data = database.read();
    const user = data.users.find(u => u.email === email);
    return user || null;
  }

  static async findById(id) {
    const database = db.getDb();
    const data = database.read();
    const user = data.users.find(u => u.id === id);
    if (!user) return null;
    
    // Убираем пароль из ответа
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async create(userData) {
    const database = db.getDb();
    const data = database.read();
    
    data.lastUserId++;
    const user = {
      id: data.lastUserId,
      email: userData.email,
      password: userData.password,
      name: userData.name || '',
      phone: '',
      address: '',
      role: 'USER',
      createdAt: new Date().toISOString()
    };
    
    data.users.push(user);
    database.write(data);
    
    return this.findById(user.id);
  }

  static async update(id, updateData) {
    const database = db.getDb();
    const data = database.read();
    const userIndex = data.users.findIndex(u => u.id === id);
    
    if (userIndex === -1) return null;
    
    if (updateData.name !== undefined) data.users[userIndex].name = updateData.name;
    if (updateData.phone !== undefined) data.users[userIndex].phone = updateData.phone;
    if (updateData.address !== undefined) data.users[userIndex].address = updateData.address;
    
    database.write(data);
    return this.findById(id);
  }

  static async getCart(userId) {
    const database = db.getDb();
    const data = database.read();
    const cartItems = data.cartItems.filter(ci => ci.user_id === userId);
    const products = data.products;
    
    return cartItems.map(item => {
      // Преобразуем product_id в число для сравнения
      const productId = typeof item.product_id === 'string' ? parseInt(item.product_id) : item.product_id;
      const product = products.find(p => p.id === productId);
      if (!product) return null;
      
      return {
        product: {
          _id: product.id,
          title: product.title,
          price: product.price,
          category: product.category,
          image: product.image,
          description: product.description,
          rating: product.rating
        },
        quantity: item.quantity
      };
    }).filter(item => item !== null);
  }

  static async addToCart(userId, productId) {
    const database = db.getDb();
    const data = database.read();
    
    // Преобразуем productId в число
    const productIdNum = typeof productId === 'string' ? parseInt(productId) : productId;
    
    const existingIndex = data.cartItems.findIndex(
      ci => ci.user_id === userId && ci.product_id === productIdNum
    );
    
    if (existingIndex !== -1) {
      data.cartItems[existingIndex].quantity++;
    } else {
      data.lastCartItemId++;
      data.cartItems.push({
        id: data.lastCartItemId,
        user_id: userId,
        product_id: productIdNum,
        quantity: 1,
        createdAt: new Date().toISOString()
      });
    }
    
    database.write(data);
    return this.getCart(userId);
  }

  static async removeFromCart(userId, productId) {
    const database = db.getDb();
    const data = database.read();
    
    // Преобразуем productId в число
    const productIdNum = typeof productId === 'string' ? parseInt(productId) : productId;
    
    data.cartItems = data.cartItems.filter(
      ci => !(ci.user_id === userId && ci.product_id === productIdNum)
    );
    
    database.write(data);
    return this.getCart(userId);
  }

  static async clearCart(userId) {
    const database = db.getDb();
    const data = database.read();
    
    data.cartItems = data.cartItems.filter(ci => ci.user_id !== userId);
    
    database.write(data);
  }
}

module.exports = User;
