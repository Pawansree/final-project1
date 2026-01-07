import mongoose from "mongoose";
import 'dotenv/config'; 

export const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            console.error("❌ Error: MONGO_URI is missing in your .env file!");
            console.log("Current Directory: ", process.cwd()); 
            return;
        }

        await mongoose.connect(mongoURI);
        console.log("DB Connected Successfully ✅");
    } catch (error) {
        console.log("DB Connection Error: ", error.message);
        process.exit(1); 
    }
}