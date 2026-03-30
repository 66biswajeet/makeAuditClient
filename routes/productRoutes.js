const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const authMiddleware = require("../middlewares/authMiddleware");
const queryFilterMiddleware = require("../middlewares/queryFilter");
const restrictTo = require("../middlewares/restrictTo");

router.use(authMiddleware); // All routes require authentication

router.get("/", queryFilterMiddleware, productController.getProducts);
router.get("/:id", productController.getProductById);
router.post("/", productController.createProduct);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);
router.get("/client/products", productController.getProductOnClientSide);
router.post(
  "/approve/:id",
  restrictTo("admin"),
  productController.approveProduct,
);

module.exports = router;
