import Order from "../models/orderModel.js";

// Create new order
export const createOrder = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      streetAddress,
      city,
      state,
      zipCode,
      country,
      deliveryNote,
      books,
      total,
      userId,
    } = req.body;

    if (
      !fullName || !email || !phoneNumber || !streetAddress ||
      !city || !state || !zipCode || !country || !books || books.length === 0
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newOrder = new Order({
      fullName,
      email,
      phoneNumber,
      streetAddress,
      city,
      state,
      zipCode,
      country,
      deliveryNote,
      books,
      total,
      userId,
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
};


// Get all orders
export const getOrders = async (req, res) => {
  try {
    const { isAdmin, _id: userId } = req.user; // from auth middleware

    let orders;
    if (isAdmin) {
      // Admin → see all orders
      orders = await Order.find().sort({ createdAt: -1 });
    } else {
      // Normal user → see only their own orders
      orders = await Order.find({ userId }).sort({ createdAt: -1 });
    }

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching orders",
      error: error.message,
    });
  }
};



// Get single order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error: error.message });
  }
};

// Delete order
export const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error: error.message });
  }
};
