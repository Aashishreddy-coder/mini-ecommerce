const express = require("express");
const auth = require("../middleware/authMiddleware");
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct,
} = require("../controllers/ProductController");

router.post("/", createProduct);
router.get("/", auth, getAllProducts);
router.get("/:id", auth, getProductById);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct);

module.exports = router;
