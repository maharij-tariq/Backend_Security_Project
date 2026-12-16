import jwt from "jsonwebtoken";
import User from "../model/signup.js";
import { verifyGoogleToken } from "../utils/google.js";
import { googleAuthSchema } from "../validations/auth.validation.js";

export const googleLogin = async (req, res) => {
  if (req.method === "GET") {
    return res.send(`
      <h2>Continue with Google</h2>
      <script src="https://accounts.google.com/gsi/client" async defer></script>
      <div id="g_id_onload"
           data-client_id="${process.env.GOOGLE_CLIENT_ID}"
           data-callback="handleGoogleLogin">
      </div>
      <div class="g_id_signin" data-type="standard"></div>
      <pre id="result"></pre>
      <script>
        async function handleGoogleLogin(response) {
          const res = await fetch("", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ credential: response.credential })
          });
          const data = await res.json();
          document.getElementById("result").textContent = JSON.stringify(data, null, 2);
        }
      </script>
    `);
  }

  try {
    const { error, value } = googleAuthSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const googleUser = await verifyGoogleToken(value.credential);

    let user = await User.findOne({
      $or: [{ googleId: googleUser.googleId }, { email: googleUser.email }],
    });

    if (!user) {
      user = await User.create({
        name: googleUser.name,
        email: googleUser.email,
        googleId: googleUser.googleId,
        role: "user",
      });
    } else if (!user.googleId) {
      user.googleId = googleUser.googleId;
      await user.save();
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
      message: "Google login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(401).json({
      message: error.message || "Google authentication failed",
    });
  }
};
