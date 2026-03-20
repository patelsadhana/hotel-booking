import express from "express";
import { getUserData, storeRecentSeachedCities, syncUserData } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const userRouter = express.Router();

userRouter.get("/test", (req, res) => res.json({ success: true, message: "User router is working" }));

// GET /api/user
userRouter.get("/", protect, getUserData);

// POST /api/user/sync-profile
userRouter.post("/sync-profile", protect, syncUserData);

// POST /api/user/store-recent-search
userRouter.post("/store-recent-search", protect, storeRecentSeachedCities);

export default userRouter;