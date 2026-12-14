# Backend App Security – JWT & HTTP-Only Cookie Authentication

A Node.js and Express backend security project implementing user signup, login, and protected routes using JWT stored in `HTTP-Only` cookies.

## Features
- **User Signup & Login:** Password hashing with `bcrypt` and user storage in MongoDB.
- **HTTP-Only Cookie Auth:** Stores JWT tokens securely in `httpOnly` cookies to protect against XSS attacks.
- **Auth Middleware:** Verifies JWT tokens on protected routes and attaches decoded user data to `req.user`.
- **Built-in HTML Login Form:** Server-rendered HTML login page with automatic redirect to protected routes.

## Tech Stack
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Token (`jsonwebtoken`) & `bcrypt`
- `cookie-parser`