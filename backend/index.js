import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./router/router.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))
app.use(express.json());
app.set("trust proxy", 1);

app.use('/api/auth',router)

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
