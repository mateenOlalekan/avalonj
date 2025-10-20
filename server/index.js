// 🌍 Core dependencies
const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// 🛠️ Local files
const connectDB = require("./config/connectDb");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const logger = require("./middleware/logger");

// 🔑 Load env & connect DB
dotenv.config();
connectDB();

const app = express();

// 🧩 Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:3000", // frontend origin
  credentials: true,
}));
app.use(logger); // 📌 log all requests

// 📦 Routes
app.use("/api/users", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// ⚠️ Error handling
app.use(notFound);
app.use(errorHandler);

// 🚀 Server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
