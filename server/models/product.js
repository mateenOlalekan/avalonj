const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    SKU: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    image: { type: String, required: true },
    colors: [{ type: String }],
    sizes: [{ type: String }],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // tracks who created the product
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
