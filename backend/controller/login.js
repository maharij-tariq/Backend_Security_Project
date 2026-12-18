import bcrypt from "bcrypt";
import User from "../model/signup.js";
import { verifyGoogleToken } from "../utils/google.js";
import { encryptPayload } from "../utils/token.js";
import { googleAuthSchema } from "../validations/auth.validation.js";
import { cookieOptions } from "../utils/cookisOptions.js";

export const setAuthCookie = async (res, user) => {
  const token = await encryptPayload(
    {
      id: String(user._id),
      role: user.role,
    },
    process.env.JWT_EXPIRES_IN || "1d"
  );

  res.cookie("token", token, cookieOptions(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,
  });

  return token;
};

export const login = async (req, res) => {
  if (req.method === "GET") {
    const clientId = process.env.GOOGLE_CLIENT_ID;

    return res.send(`
      <div style="max-width:420px; margin:40px auto; font-family:Arial,sans-serif;">
        <h2>Login</h2>
        <form id="loginForm" method="POST">
          <input type="email" name="email" placeholder="Email" required style="width:100%; padding:8px; margin-bottom:10px; box-sizing:border-box;" />
          <input type="password" name="password" placeholder="Password" required style="width:100%; padding:8px; margin-bottom:10px; box-sizing:border-box;" />
          <button type="submit" style="width:100%; padding:8px; cursor:pointer;">Login</button>
        </form>

        <div id="googleBtn" style="margin-top:12px;"></div>
        <pre id="result" style="background:#f5f5f5; padding:10px; margin-top:12px; white-space:pre-wrap;"></pre>
      </div>

      <script src="https://accounts.google.com/gsi/client" async defer></script>
      <script>
        const GOOGLE_CLIENT_ID = "${clientId}";
        const form = document.getElementById("loginForm");

        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const email = form.email.value;
          const password = form.password.value;

          const res = await fetch(window.location.pathname, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email, password }),
          });

          const data = await res.json();
          alert(data.message || (res.ok ? "Login successful" : "Login failed"));
        });

        async function handleGoogleCredential(response) {
          const googleEndpoint = window.location.pathname.replace(/\\/login\\/?$/, "/google");

          const res = await fetch(googleEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ credential: response.credential }),
          });

          const data = await res.json();
          alert(data.message || (res.ok ? "Google login successful" : "Google login failed"));
        }

        function initGoogleButton() {
          if (!window.google || !window.google.accounts || !window.google.accounts.id) {
            setTimeout(initGoogleButton, 150);
            return;
          }

          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleCredential,
          });

          window.google.accounts.id.renderButton(
            document.getElementById("googleBtn"),
            {
              theme: "outline",
              size: "large",
              text: "continue_with",
              width: 320,
            }
          );
        }

        document.addEventListener("DOMContentLoaded", initGoogleButton);
      </script>
    `);
  }

  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail }).select("+password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "This account was created with Google. Please use Continue with Google.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    await setAuthCookie(res, user);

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

export const googleLogin = async (req, res) => {
  try {
    const { error, value } = googleAuthSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const payload = await verifyGoogleToken(value.credential);
    if (!payload || !payload.email || !payload.sub) {
      return res.status(401).json({ message: "Invalid Google token" });
    }

    if (payload.email_verified === false) {
      return res.status(401).json({ message: "Google email is not verified" });
    }

    const email = payload.email.toLowerCase().trim();
    const googleId = payload.sub;
    const name = payload.name || email.split("@")[0];

    let user = await User.findOne({
      $or: [{ googleId }, { email }],
    });

    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        provider: "google",
        role: "customer",
        password,
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      if (!user.provider) {
        user.provider = "google";
      }
      await user.save();
    }

    await setAuthCookie(res, user);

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
    res.status(500).json({
      message: error.message,
    });
  }
};
