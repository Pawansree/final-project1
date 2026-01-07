import express from "express";
import { addFood, listFood, removeFood } from "../controllers/foodController.js"; // .js extension marchipokandi
import multer from "multer";

const foodRouter = express.Router();

const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}${file.originalname}`);
    }
});

const upload = multer({ storage: storage });

// 2. Routes
foodRouter.post("/add", upload.single("image"), addFood); 
foodRouter.get("/list", listFood);
foodRouter.post("/remove", removeFood);

export default foodRouter;