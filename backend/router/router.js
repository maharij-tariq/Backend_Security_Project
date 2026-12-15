import express from "express";
import { login } from "../controller/login.js";
import  {profile, register}  from "../controller/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { loginIpLimiter } from "../middleware/authLimiter.js";

const router = express.Router();
// Register route
router.post("/register", register);
// Login route
router.get("/login", login);
router.post("/login",loginIpLimiter, login);
//get router
router.get('/profile',authMiddleware,profile)
export default router;