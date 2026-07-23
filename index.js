const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const validateEnv = require('./config/validateEnv');

dotenv.config();

// Validate environment
validateEnv();

const { connectDB } = require('./config/db');
const errorHandler = require("./middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Root Route
app.get('/', (req, res) => {
  res.send('Ecommerce API is running!');
});

// Connect to DB and start server
connectDB().then(() => {
  const productRoutes = require('./routes/productRoutes');
  app.use('/api/products', productRoutes);

  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to connect to MongoDB:', err);
});

module.exports = app;