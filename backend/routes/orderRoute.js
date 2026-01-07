import express from "express";
import { 
    placeOrder, 
    userOrders, 
    updateStatus, 
    verifyOrder, 
    getOrderStatus, 
    listOrders 
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/auth.js";

const orderRouter = express.Router();

// User routes
orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/userorders", authMiddleware, userOrders);
orderRouter.post("/status-info", authMiddleware, getOrderStatus);
orderRouter.post("/verify", verifyOrder);

orderRouter.get("/list", listOrders); 
orderRouter.post("/status", updateStatus);

export default orderRouter;