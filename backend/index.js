import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./router/router.js";
import cookieParser from "cookie-parser";
import cors from 'cors'

dotenv.config();

const app = express();
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  method: ['GET','POST','PUT','PATCH','OPTIONS'],
  allowedHeaders : ['Content-Type','Authorization']
}))
app.use(express.json());
app.set("trust proxy", 1);

app.use('/api/auth',router)

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
