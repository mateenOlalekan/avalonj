const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

// =======================
// 🔐 Generate JWT in cookie
// =======================
const generateToken = (res, id, role) => {
  const token = jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // only https in prod
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  });
};

// =======================
// 📌 Register User
// =======================
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({message :"Please provide all required fields"});
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400).json({me})
    throw new Error("User already exists");
  }

  // first user becomes admin
  const usersCount = await User.countDocuments();
  const role = usersCount === 0 ? "admin" : "user";

  // hash password before saving
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({ name, email, password: hashedPassword, role });

  if (user) {
    generateToken(res, user._id, user.role);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// =======================
// 📌 Login User
// =======================
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    generateToken(res, user._id, user.role);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// =======================
// 📌 Logout User
// =======================
const logoutUser = asyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0), // expire immediately
  });
  res.json({ message: "Logged out successfully" });
});

// =======================
// 📌 Get All Users (Admin)
// =======================
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// =======================
// 📌 Get Single User by ID (Admin)
// =======================
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

// =======================
// 📌 Delete User (Admin)
// =======================
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    if (user.role === "admin") {
      res.status(403);
      throw new Error("Cannot delete an admin user");
    }
    await user.deleteOne();
    res.json({ message: "User removed" });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

// =======================
// 📌 Update User (Admin or Self)
// =======================
const updateUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  let user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // Allow user to update only themselves, unless admin
  if (req.user.role !== "admin" && req.user._id.toString() !== user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to update this user");
  }

  user.name = name || user.name;
  user.email = email || user.email;

  if (password) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt); // re-hash new password
  }

  if (role && req.user.role === "admin") {
    user.role = role; // only admin can change role
  }

  const updatedUser = await user.save();
  res.json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
  });
});

// =======================
// 📌 Get Logged-in User Profile
// =======================
const getProfile = asyncHandler(async (req, res) => {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
});

// =======================
// 📌 Forgot Password (request reset)
// =======================
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // For simplicity → issue a short-lived reset token (in real app, email it)
  const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  res.json({
    message: "Password reset token generated",
    resetToken, // ⚠️ in production, send via email, not API response
  });
});

// =======================
// 📌 Reset Password
// =======================
const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(400);
    throw new Error("Invalid or expired token");
  }
});

module.exports = {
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
};
