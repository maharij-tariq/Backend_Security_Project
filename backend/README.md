## About This Code
This code adds a rate limit to the login route in Node.js and Express. It stops users from trying a wrong password too many times in a short time.

## What It Does
- Blocks an IP address after too many failed login tries.
- Does not count successful logins (`skipSuccessfulRequests: true`).
- Sends a clear `429` error message with the wait time left (`secondsLeft`).
- Tested in Postman.

## Tools Used
- Node.js
- Express.js
- `express-rate-limit`
