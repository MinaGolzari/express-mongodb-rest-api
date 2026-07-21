const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');  

// ---------- Read ----------

router.get("/", productController.getProducts);

router.get("/search", productController.searchProducts);

router.get("/report", productController.getSalesReport);

router.get("/advanced-report", productController.getAdvancedReport);

router.get("/paginated", productController.getPaginatedProducts);

router.get("/:id", productController.getProductById);

// ---------- Write ----------

router.post("/", productController.createProduct);

router.put("/:id", productController.updateProduct);

router.delete("/:id", productController.deleteProduct);

module.exports = router;