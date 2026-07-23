const { getDB } = require('./db');

async function createIndexes() {
  try {
    const db = getDB();
    
    console.log('Creating indexes...');

    // Product Indexes
    await db.collection('products').createIndexes([
      // Text Search Index
      { 
        key: { name: "text", category: "text" },
        name: "product_text_search",
        weights: { name: 10, category: 5 }
      },

      // Common query indexes
      { key: { category: 1 }, name: "idx_category" },
      { key: { price: 1 }, name: "idx_price" },
      { key: { stock: 1 }, name: "idx_stock" },
      
      // Compound indexes for frequent queries
      { key: { category: 1, price: -1 }, name: "idx_category_price" },
      { key: { price: 1, stock: 1 }, name: "idx_price_stock" }
    ]);

    console.log('✅ All indexes created successfully');
  } catch (err) {
    console.error('❌ Error creating indexes:', err);
  }
}

module.exports = createIndexes;