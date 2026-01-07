import 'dotenv/config'
import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import orderRouter from "./routes/orderRoute.js"
import cartRouter from "./routes/cartRoute.js"

// 1. App Config
const app = express()
const port = process.env.PORT || 4000;

// 2. Middleware
app.use(express.json()) 
app.use(cors()) 

// 3. DB Connection
connectDB(); 

// 4. API Endpoints
app.use("/api/food", foodRouter)
app.use("/api/user", userRouter)
app.use("/api/order", orderRouter)
app.use("/api/cart", cartRouter)

app.use("/images", express.static('uploads'))

app.get("/", (req, res) => {
    res.send("API Working Successfully")
})

// 6. Start Server
app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`)
})