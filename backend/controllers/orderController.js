const Order = require("../models/Order");
const Product = require("../models/Product");

// PLACE ORDER (Buyer)
exports.placeOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (quantity > product.quantity) {
      return res.status(400).json({ message: "Insufficient quantity" });
    }

    const totalPrice = product.price * quantity;

    const order = await Order.create({
      buyer: req.user._id,
      product: productId,
      quantity,
      totalPrice
    });

    // reduce product quantity
    product.quantity -= quantity;
    await product.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// BUYER ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate("product", "name price")
      .populate("buyer", "name email");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
