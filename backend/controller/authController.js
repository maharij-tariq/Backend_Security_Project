import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/signup.js";
// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }
    const user = await User.create({
      name,
      email,
      password
    });
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// PROFILE
export const profile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export  const getAll = (req,res) =>{
   const dummyData = {
    users : [{userId : 1 , name : "mahairj",email:"maharij@tariq"}]
   }
   return res.status(200).json({message:'data fetched successfully', user: dummyData})
}