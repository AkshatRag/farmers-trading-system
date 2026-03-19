const Product = require("../models/Product");

// ADD PRODUCT (Farmer)
exports.addProduct = async (req, res) => {
  try {
    const { name, category, price, quantity, description } = req.body;

    const product = await Product.create({
      farmer: req.user._id,
      name,
      category,
      price,
      quantity,
      description
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET FARMER PRODUCTS
exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await product.deleteOne();
    res.json({ message: "Product removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL PRODUCTS (Buyer)
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("farmer", "name email");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
