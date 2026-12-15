import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/signup.js";

export const login = async (req, res) => {
  if (req.method === "GET") {
    return res.send(`
      <h2>Login</h2>
      <form method="POST">
        <input type="email" name="email" placeholder="Email" required style="width:100%; padding:8px; margin-bottom:10px;" />
        <input type="password" name="password" placeholder="Password" required style="width:100%; padding:8px; margin-bottom:10px;" />
        <button type="submit" style="width:100%; padding:8px;">Login</button>
      </form>
    `);
  }

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

