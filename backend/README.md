# Express Backend API (CORS Configured)

A Node.js and Express.js backend service configured with Cross-Origin Resource Sharing (CORS) to allow safe communication with the React frontend.

## Features
- Configured `cors` middleware with allowed frontend origin (`http://localhost:5173` / `http://localhost:5174`)
- Enabled `credentials: true` for cookies and authenticated requests
- Defined allowed HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`) and headers (`Content-Type`, `Authorization`)
- Ready for REST API routes and database integration

## Tech Stack
- **Backend:** Node.js, Express.js
- **Middleware:** `cors`
- **Frontend Client:** React (`fetch` / `axios`)

## Setup & Run

1. Install dependencies:
   ```bash
   npm install

