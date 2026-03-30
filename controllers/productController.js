const mongoose = require("mongoose");
const Product = require("../models/productModel");

// Create a new product
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    console.error("Error in createProduct:", err);
    next(err);
  }
};

// Get list of products (supports simple filters / pagination)
exports.getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      minPrice,
      maxPrice,
      status,
    } = req.query;
    const filter = { ...req.queryFilter };

    if (category) filter.productCategory = category;

    if (minPrice || maxPrice) {
      filter.productPrice = {};
      if (minPrice) filter.productPrice.$gte = Number(minPrice);
      if (maxPrice) filter.productPrice.$lte = Number(maxPrice);
    }

    if (status) filter.status = status;

    const total = await Product.countDocuments(filter);

    const skip = (Number(page) - 1) * Number(limit);

    let query = Product.find(filter).skip(skip).limit(Number(limit));

    if (req.user.role === "vendor") {
      query = query.populate("vendorId", "username");
    }

    const products = await query.lean();

    res.json({
      success: true,
      results: products.length,
      totalProducts: total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      data: products,
    });
  } catch (err) {
    console.error("Error in getProducts:", err);
    next(err);
  }
};

// Get a single product by Mongo _id or numeric productId
exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product = null;

    if (!product && !isNaN(id)) {
      product = await Product.findOne({ productId: Number(id) });
    }

    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// separated get method to fetch only approved products for client side (no auth required)
exports.getProductOnClientSide = async (req, res, next) => {
  try {
    const filter = { status: "approved" };

    const products = await Product.find(filter).lean();

    res.json({
      success: true,
      results: products.length,
      data: products,
    });
  } catch (err) {
    next(err);
  }
};

// Update product by id (Mongo _id or numeric productId)
exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product = null;

    if (!product && !isNaN(id)) {
      product = await Product.findOneAndUpdate(
        { productId: Number(id) },
        req.body,
        { new: true, runValidators: true },
      );
    }

    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// Delete product by id (Mongo _id or numeric productId)
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product = null;

    if (!product && !isNaN(id)) {
      product = await Product.findOneAndDelete({ productId: Number(id) });
    }

    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};

// controllers/productController.js
export const approveProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true },
  );

  if (!product) return res.status(404).json({ message: "Product not found" });

  res.status(200).json({ message: "Product approved and live!", product });
};
