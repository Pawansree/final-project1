import userModel from "../models/userModel.js"; 
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

// Helper function to create JWT Token
const createToken = (id) => {
    // Make sure JWT_SECRET is defined in your .env file
    return jwt.sign({ id }, process.env.JWT_SECRET || "default_secret_key");
}

// 1. Login User Logic
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User doesn't exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        const token = createToken(user._id);
        res.json({ success: true, token });
    } catch (error) {
        console.log("Login Error:", error);
        res.json({ success: false, message: "Error in login" });
    }
}

// 2. Register User Logic
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        // Check if user already exists
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        // Validation (Email and Password length)
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password (min 8 chars)" });
        }

        // Password hashing
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create New User
        const newUser = new userModel({
            name: name,
            email: email,
            password: hashedPassword
        });

        // Save User to Database
        const user = await newUser.save();
        
        // Generate Token
        const token = createToken(user._id);
        res.json({ success: true, token });

    } catch (error) {
        console.log("Registration Error Detail:", error); // This will show exactly where it fails
        res.json({ success: false, message: "Error in registration" });
    }
}

export { loginUser, registerUser };