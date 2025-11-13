import express from 'express';
import dotenv from "dotenv";
import { connectDB } from './config/database.js';
import productRoutes from "./routes/product.route.js"

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/products", productRoutes)

app.listen(PORT, () => {
    connectDB();
    console.log("Server started at http://localhost:" + PORT)
})

