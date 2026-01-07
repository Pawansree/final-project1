import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// 1. Placing User Order (Authenticated)
const placeOrder = async (req, res) => {
    try {
        const newOrder = new orderModel({
            userId: req.body.userId, 
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
            payment: true // Mock payment set to true
        })
        await newOrder.save();

        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

        res.json({ 
            success: true, 
            message: "Order Placed Successfully",
            orderId: newOrder._id 
        });

    } catch (error) {
        console.log("Order Error:", error);
        res.json({ success: false, message: "Error in placing order" });
    }
}

const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.body.userId });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching orders" });
    }
}

const getOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.body;
        const order = await orderModel.findById(orderId);
        if (order) {
            res.json({ success: true, data: order });
        } else {
            res.json({ success: false, message: "Order not found" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching status" });
    }
}

const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({ success: true, data: orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// 5. Update Order Status (Admin Use)
const updateStatus = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, { status: req.body.status });
        res.json({ success: true, message: "Status Updated Successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error updating status" });
    }
}

// Mock verify function
const verifyOrder = async (req, res) => {
    res.json({ success: true, message: "Payment Verified (Mock)" });
}

export { placeOrder, userOrders, getOrderStatus, listOrders, updateStatus, verifyOrder };