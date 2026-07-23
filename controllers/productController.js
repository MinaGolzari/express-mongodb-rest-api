const Product = require('../models/Product');
const AppError = require("../errors/AppError");
const asyncHandler = require('../middlewares/asyncHandler');
const ApiResponse = require('../utils/apiResponse');
const { 
  toProductDTO, 
  toProductDTOList, 
  ProductCreateDTO, 
  ProductUpdateDTO 
} = require('../dtos/productDTO');

exports.getProducts = asyncHandler(async (req, res) => {
  const products = await Product.getAll();
  const dtos = toProductDTOList(products);
  return ApiResponse.success(res, dtos, "Products retrieved successfully");
});

exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.getById(req.params.id);
  if (!product) throw new AppError("Product not found", 404);
  
  const dto = toProductDTO(product);
  return ApiResponse.success(res, dto, "Product retrieved successfully");
});

exports.createProduct = asyncHandler(async (req, res) => {
  const createDto = new ProductCreateDTO(req.body);
  const result = await Product.create(createDto);
  
  return ApiResponse.success(res, { 
    id: result.insertedId 
  }, "Product created successfully", 201);
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const updateDto = new ProductUpdateDTO(req.body);
  const result = await Product.update(req.params.id, updateDto);
  
  if (result.matchedCount === 0) throw new AppError("Product not found", 404);
  
  return ApiResponse.success(res, null, "Product updated successfully");
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const result = await Product.delete(req.params.id);
  if (result.deletedCount === 0) throw new AppError("Product not found", 404);
  return ApiResponse.success(res, null, "Product deleted successfully");
});

// Reports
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

    return ApiResponse.success(res, report, "Sales report generated successfully");
  } catch (err) {
    return ApiResponse.error(res, err.message, 500);
  }
};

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

    return ApiResponse.success(res, report, "Advanced report generated successfully");
  } catch (err) {
    return ApiResponse.error(res, err.message, 500);
  }
};

// Search
exports.searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return ApiResponse.error(res, "Search query is required", 400);
    }

    const products = await Product.getCollection().find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } }
      ]
    }).toArray();

    const dtos = toProductDTOList(products);
    return ApiResponse.success(res, dtos, "Search results");
  } catch (err) {
    return ApiResponse.error(res, err.message, 500);
  }
};

// Paginated Products
exports.getPaginatedProducts = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      category, 
      minPrice, 
      maxPrice,
      sortBy = "price",
      sortOrder = "desc",
      search
    } = req.query;

    const query = {};
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === "asc" ? 1 : -1;

    const skip = (Number(page) - 1) * Number(limit);
    const limitNum = Math.min(Math.max(Number(limit), 1), 50);

    const products = await Product.getCollection()
      .find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum)
      .toArray();

    const total = await Product.getCollection().countDocuments(query);

    const pagination = {
      page: Number(page),
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
      hasNext: Number(page) < Math.ceil(total / limitNum),
      hasPrev: Number(page) > 1
    };

    const dtos = toProductDTOList(products);

    return ApiResponse.paginated(res, dtos, pagination, "Products fetched successfully");

  } catch (err) {
    return ApiResponse.error(res, err.message, 500);
  }
};