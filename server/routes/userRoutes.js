const express = require("express");
const {
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
  getProfile,
} = require("../controllers/authController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Profile
router.get("/me", protect, getProfile);

// Admin only
router.get("/", protect, authorize("admin"), getUsers);
router.get("/:id", protect, authorize("admin"), getUserById);
router.put("/:id", protect, updateUser); // admin updates any / user updates self
router.delete("/:id", protect, authorize("admin"), deleteUser);

module.exports = router;
