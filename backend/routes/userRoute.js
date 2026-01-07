import express from "express"
import { loginUser, registerUser } from "../controllers/userController.js"

const userRouter = express.Router();

// Route for creating a new account (POST request)
userRouter.post("/register", registerUser);

// Route for logging in (POST request)
userRouter.post("/login", loginUser);

// Optional: Test route to see if user API is reachable
userRouter.get("/test", (req, res) => {
    res.json({ success: true, message: "User API is working!" });
});

export default userRouter;