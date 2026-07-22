const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const validate = require('../middlewares/validate');
const validateObjectId = require('../middlewares/validateObjectId');
const { createProductSchema, updateProductSchema } = require('../validators/productValidator');

// Read
router.get("/", productController.getProducts);
router.get("/search", productController.searchProducts);
router.get("/report", productController.getSalesReport);
router.get("/advanced-report", productController.getAdvancedReport);
router.get("/paginated", productController.getPaginatedProducts);
router.get("/:id", validateObjectId("id"), productController.getProductById);

// Write
router.post("/", validate(createProductSchema), productController.createProduct);
router.put("/:id", validateObjectId("id"), validate(updateProductSchema), productController.updateProduct);
router.delete("/:id", validateObjectId("id"), productController.deleteProduct);

module.exports = router;