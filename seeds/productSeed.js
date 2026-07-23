const Product = require('../models/Product');

const products = [
  {
    name: "ASUS ROG Gaming Laptop",
    category: "electronics",
    price: 45000000,
    stock: 12,
    sold: 3,
    tags: ["gaming", "asus", "rtx", "high-performance"]
  },
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "accessories",
    price: 8500000,
    stock: 25,
    sold: 8,
    tags: ["sony", "wireless", "noise-cancelling", "premium"]
  },
  {
    name: "Logitech G Pro Gaming Mouse",
    category: "accessories",
    price: 3200000,
    stock: 40,
    sold: 15,
    tags: ["gaming", "logitech", "lightweight"]
  },
  {
    name: "27-inch 144Hz Gaming Monitor",
    category: "electronics",
    price: 12500000,
    stock: 8,
    sold: 2,
    tags: ["gaming", "monitor", "high-refresh-rate"]
  },
  {
    name: "RGB Mechanical Keyboard",
    category: "accessories",
    price: 2450000,
    stock: 30,
    sold: 12,
    tags: ["mechanical", "rgb", "gaming"]
  }
];

const seedProducts = async () => {
  try {
    const count = await Product.getCollection().countDocuments();
    
    if (count === 0) {
      await Product.getCollection().insertMany(products);
      console.log(`✅ ${products.length} products seeded successfully!`);
    } else {
      console.log(`ℹ️ Database already has ${count} products. Seeding skipped.`);
    }
  } catch (err) {
    console.error('❌ Seeding failed:', err);
  }
};

module.exports = seedProducts;