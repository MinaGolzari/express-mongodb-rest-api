const Product = require('../models/Product');

const {
  createProductSchema,
  updateProductSchema
} = require("../validators/productValidator");

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.getAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createProduct = async (req, res) => {
  const { error, value } = createProductSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map(x => x.message)
    });
  }

  try {
    const result = await Product.create(value);
    res.status(201).json({
      message: "Product created successfully",
      id: result.insertedId
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateProduct = async (req, res) => {

  const { error, value } =
    updateProductSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

  if (error) {

    return res.status(400).json({

      message: "Validation failed",

      errors: error.details.map(x => x.message)

    });

  }

  try {
    const { id } = req.params;
    const result = await Product.update(id, value);

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Product.delete(id);

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSalesReport = async (req, res) => {
  try {
    const report = await Product.getCollection().aggregate([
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

// جستجوی متنی
exports.searchProducts = async (req, res) => {

  try {
    const { q } = req.query;
    if (!q) {

      return res.status(400).json({

        message: "Search query is required"

      });
    }

    const products = await Product.getCollection().find({
      $text: { $search: q }
    }).toArray();
    res.json(products);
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

exports.getProductById = async (req, res) => {
  try {

    const product = await Product.getById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};
