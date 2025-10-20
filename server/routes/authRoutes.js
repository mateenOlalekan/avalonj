const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
  getProfile,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// Protected routes
router.post("/logout", protect, logoutUser);
router.get("/me", protect, getProfile);

// Admin routes
router.get("/", protect, authorize("admin"), getUsers);
router.get("/:id", protect, authorize("admin"), getUserById);
router.delete("/:id", protect, authorize("admin"), deleteUser);
router.put("/:id", protect, authorize("admin", "user"), updateUser);

module.exports = router;
