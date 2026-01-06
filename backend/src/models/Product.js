const db = require('../config/db');

class Product {
  static async findAll() {
    const database = db.getDb();
    const data = database.read();
    
    return data.products
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(product => ({
        _id: product.id,
        title: product.title,
        price: product.price,
        category: product.category,
        image: product.image,
        description: product.description,
        rating: product.rating,
        createdAt: product.createdAt
      }));
  }

  static async findById(id) {
    const database = db.getDb();
    const data = database.read();
    const productIdNum = typeof id === 'string' ? parseInt(id) : id;
    const product = data.products.find(p => p.id === productIdNum);
    
    if (!product) return null;
    
    return {
      _id: product.id,
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
      rating: product.rating,
      createdAt: product.createdAt
    };
  }

  static async create(productData) {
    const database = db.getDb();
    const data = database.read();
    const { title, price, category, image, description = '', rating = 0 } = productData;
    
    data.lastProductId++;
    const product = {
      id: data.lastProductId,
      title,
      price,
      category,
      image,
      description,
      rating,
      createdAt: new Date().toISOString()
    };
    
    data.products.push(product);
    database.write(data);
    
    return this.findById(product.id);
  }

  static async update(id, updateData) {
    const database = db.getDb();
    const data = database.read();
    const productIdNum = typeof id === 'string' ? parseInt(id) : id;
    const productIndex = data.products.findIndex(p => p.id === productIdNum);
    
    if (productIndex === -1) return null;
    
    if (updateData.title !== undefined) data.products[productIndex].title = updateData.title;
    if (updateData.price !== undefined) data.products[productIndex].price = updateData.price;
    if (updateData.category !== undefined) data.products[productIndex].category = updateData.category;
    if (updateData.image !== undefined) data.products[productIndex].image = updateData.image;
    if (updateData.description !== undefined) data.products[productIndex].description = updateData.description;
    if (updateData.rating !== undefined) data.products[productIndex].rating = updateData.rating;
    
    database.write(data);
    return this.findById(productIdNum);
  }

  static async delete(id) {
    const database = db.getDb();
    const data = database.read();
    const productIdNum = typeof id === 'string' ? parseInt(id) : id;
    const initialLength = data.products.length;
    
    data.products = data.products.filter(p => p.id !== productIdNum);
    database.write(data);
    
    return data.products.length < initialLength;
  }
}

module.exports = Product;
