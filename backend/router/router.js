import express from "express";
import { login, setAuthCookie } from "../controller/login.js";
import  {getAll, profile, register}  from "../controller/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { loginIpLimiter } from "../middleware/authLimiter.js";
import { googleLogin } from "../controller/authgoogle.js";
import { logout } from "../controller/logout.js";

const router = express.Router();
// Register route
router.post("/register", register);
// Login route
router.get("/login", login);
router.post("/login",loginIpLimiter, login);
//get router
router.get('/profile',authMiddleware,profile)
router.all("/google", googleLogin);
router.post('/logout',logout)
router.get('/data',getAll)



// 2. Google credential token verify karke login/JWT dene ke liye (POST)
router.post("/google", googleLogin);
export default router;