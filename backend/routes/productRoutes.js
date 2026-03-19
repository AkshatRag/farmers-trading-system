const express = require("express");
const {
  addProduct,
  getMyProducts,
  deleteProduct,
  getAllProducts
} = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// BUYER → view all products
router.get("/", protect, getAllProducts);

// FARMER → add product
router.post("/", protect, addProduct);

// FARMER → view own products
router.get("/my", protect, getMyProducts);

// FARMER → delete product
router.delete("/:id", protect, deleteProduct);

module.exports = router;
