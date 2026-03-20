import { clerkMiddleware } from '@clerk/express';
import cors from "cors";
import "dotenv/config";
import express from "express";
import connectCloudinary from "./configs/cloudinary.js";
import connectDB from "./configs/db.js";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
import { syncUserData } from "./controllers/userController.js";
import { protect } from "./middleware/authMiddleware.js";
import bookingRouter from "./routes/bookingRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import userRouter from "./routes/userRoutes.js";

connectDB();
connectCloudinary();

const app = express()
app.use(cors()) ///enable cross-origin resource sharing

//Middleware
app.use(express.json())
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});
app.use(clerkMiddleware())

//API TO listen Webhook
app.use("/api/clerk", clerkWebhooks);

// Direct Route to bypass any router issues
app.post("/api/user/sync-profile", protect, syncUserData);

app.use('/api/user', userRouter)

// API Routes - Must come before catch-all routes
app.use('/api/hotels', hotelRouter)
app.use('/api/rooms', roomRouter)
app.use('/api/booking', bookingRouter)

// Test routes
app.get("/api-test", (req, res) => res.send("API is working"))
app.get("/", (req, res) => res.send("API is working"))

// Final 404 catch-all
app.use((req, res) => {
    console.log(`Route Not Found: ${req.method} ${req.originalUrl}`);
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found on this server.`
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));