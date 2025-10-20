const asyncHandler = require("express-async-handler");
const Product = require("../models/product");

// @desc Create product (admin only)
const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    brand,
    SKU,
    category,
    price,
    discountPrice,
    countInStock,
    image,
    colors,
    sizes,
  } = req.body;

  const productExists = await Product.findOne({ SKU });
  if (productExists) {
    return res.status(400).json({ message: "Product with this SKU already exists" });
  }

  const product = await Product.create({
    name,
    description,
    brand,
    SKU,
    category,
    price,
    discountPrice,
    countInStock,
    image,
    colors,
    sizes,
    user: req.user._id,
  });

  res.status(201).json(product);
});

// @desc Get all products
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// @desc Get product by ID
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// @desc Update product (admin only)
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.brand = req.body.brand || product.brand;
    product.SKU = req.body.SKU || product.SKU;
    product.category = req.body.category || product.category;
    product.price = req.body.price || product.price;
    product.discountPrice = req.body.discountPrice || product.discountPrice;
    product.countInStock = req.body.countInStock || product.countInStock;
    product.image = req.body.image || product.image;
    product.colors = req.body.colors || product.colors;
    product.sizes = req.body.sizes || product.sizes;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// @desc Delete product (admin only)
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: "Product removed" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
