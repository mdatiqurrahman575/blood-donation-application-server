# 🩸 Blood Donation Application - Server (Backend)

A robust, modular RESTful API built with **Express.js** and **MongoDB** for the Blood Donation Application. It manages role-based access control (Admin, Donor, Volunteer), blood donation requests, donor search, SSLCommerz payment gateway integration, dashboard analytics, and an AI-powered blood donation assistant.

## 🚀 Key Features
- **Modular Architecture:** Clean separation of concerns (`model`, `service`, `controller`, `route`) for Users, Donation Requests, Funding, Stats, Auth, and AI Chatbot.
- **Role-Based Access Control (RBAC):** Custom JWT verification and role guard middlewares supporting `admin`, `donor`, and `volunteer` permissions.
- **Donation Request Lifecycle:** Full CRUD with status transitions (`pending` -> `inprogress` -> `done`/`canceled`), filtering, pagination, and block-status enforcement.
- **SSLCommerz Payment Gateway:** Seamless organization funding flow with payment initialization, success, failure, and cancel callbacks.
- **Dashboard Analytics:** MongoDB aggregation pipelines generating real-time counts and daily, weekly, and monthly chart statistics.
- **AI Blood Donation Chatbot:** Integrated Google Gemini AI (`@google/genai`) assistant providing blood donation guidance with medical disclaimers.

## 🛠️ Tech Stack & NPM Packages
- **Runtime & Framework:** Node.js, Express.js (ES Modules)
- **Database & ODM:** MongoDB Atlas, Mongoose
- **Authentication & Security:** JSON Web Token (`jsonwebtoken`), `cookie-parser`, `cors`, `dotenv`
- **Payment Gateway:** `sslcommerz-lts`
- **AI Integration:** `@google/genai`

## ⚙️ Environment Variables
Create a `.env` file in the root directory and configure:
\`\`\`env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
JWT_ACCESS_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
STORE_ID=your_sslcommerz_store_id
STORE_PASS=your_sslcommerz_store_password
IS_LIVE=false
SERVER_URL=http://localhost:5000
CLIENT_URL=http://localhost:3000
GEMINI_API_KEY=your_gemini_api_key
\`\`\`
