const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
  addToCart,
  getCart,
  removeFromCart,
  clearCart,
  updateCartItem,
} = require("../controllers/CartController");

router.post("/add", auth, addToCart);
router.get("/", auth, getCart);
router.delete("/remove/:productId", auth, removeFromCart);
router.delete("/clear", auth, clearCart);
router.put("/update/:productId", auth, updateCartItem);

module.exports = router;
