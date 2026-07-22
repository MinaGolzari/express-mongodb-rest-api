const Product = require('../models/Product');
const AppError = require("../errors/AppError");
const asyncHandler = require('../middlewares/asyncHandler');

exports.getProducts = asyncHandler(async (req, res) => {
  const products = await Product.getAll();
  res.json(products);
});

exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.getById(req.params.id);
  if (!product) throw new AppError("Product not found", 404);
  res.json(product);
});

exports.createProduct = asyncHandler(async (req, res) => {
  const result = await Product.create(req.body);
  res.status(201).json({
    message: "Product created successfully",
    id: result.insertedId
  });
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const result = await Product.update(req.params.id, req.body);
  if (result.matchedCount === 0) throw new AppError("Product not found", 404);
  res.json({ message: "Product updated successfully" });
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const result = await Product.delete(req.params.id);
  if (result.deletedCount === 0) throw new AppError("Product not found", 404);
  res.json({ message: "Product deleted successfully" });
});

// Reports & Advanced Queries
exports.getSalesReport = async (req, res) => {
  try {
    const report = await Product.getCollection().aggregate([
      { $match: { sold: { $gt: 0 } } },
      {
        $group: {
          _id: "$category",
          totalSold: { $sum: "$sold" },
          totalRevenue: { $sum: { $multiply: ["$price", "$sold"] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]).toArray();
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const products = await Product.getCollection().find({
      $or: [
        { name: { $regex: q, $options: "i" } },      //(case insensitive)
        { category: { $regex: q, $options: "i" } },
        { tags: { $in: [new RegExp(q, "i")] } }      
      ]
    }).toArray();

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.getSalesReport = async (req, res) => {
  try {
    const report = await Product.getCollection().aggregate([
      {
        $match: { sold: { $gt: 0 } }
      },
      {
        $group: {
          _id: "$category",
          totalSold: { $sum: "$sold" },
          totalRevenue: { $sum: { $multiply: ["$price", "$sold"] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]).toArray();

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Pagination + Filter
exports.getPaginatedProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, minPrice, maxPrice } = req.query;

    const query = {};
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const products = await Product.getCollection()
      .find(query)
      .sort({ price: -1 })
      .skip((page - 1) * Number(limit))
      .limit(Number(limit))
      .toArray();

    const total = await Product.getCollection().countDocuments(query);

    res.json({
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// گزارش پیشرفته
exports.getAdvancedReport = async (req, res) => {
  try {
    const report = await Product.getCollection().aggregate([
      { $match: { sold: { $gt: 0 } } },
      {
        $group: {
          _id: "$category",
          totalRevenue: { $sum: { $multiply: ["$price", "$sold"] } },
          totalSold: { $sum: "$sold" },
          avgPrice: { $avg: "$price" },
          productCount: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]).toArray();

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


