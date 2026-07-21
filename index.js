const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Routes (قبل از listen)
app.get('/', (req, res) => {
  res.send('Ecommerce API is running!');
});

// اتصال به دیتابیس + راه‌اندازی سرور
connectDB().then(() => {
  const productRoutes = require('./routes/productRoutes');
  app.use('/api/products', productRoutes);

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to connect to MongoDB', err);
});

module.exports = app;