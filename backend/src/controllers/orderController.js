const Order = require('../models/order');

// Place a new Order
exports.createOrder = async (req, res) => {
    try {
        const { orderItems, totalAmount } = req.body;

        const newOrder = new Order({
            user: req.user.id, // Middleware se mil jayega
            orderItems,
            totalAmount,
            paymentStatus: 'Pending'
        });

        await newOrder.save();
        res.status(201).json({ message: "Order placed successfully!", order: newOrder });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Get logged-in user's orders
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).populate('orderItems.product', 'name price');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};