// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import app from './app.js';

// dotenv.config();

// const port = process.env.PORT || 5000;
// const uri = process.env.MONGODB_URI;

// async function startServer() {
//   try {
//     await mongoose.connect(uri);
//     console.log('✅ Connected to MongoDB Atlas successfully!');

//     app.listen(port, () => {
//       console.log(`🚀 Server is running on http://localhost:${port}`);
//     });
//   } catch (error) {
//     console.error('❌ Failed to connect to MongoDB:', error);
//     process.exit(1);
//   }
// }

// startServer();

import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

const port = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI;

async function startServer() {
  try {
    if (uri && mongoose.connection.readyState !== 1) {
      await mongoose.connect(uri, { dbName: "bloodDonationDB" });
      console.log("✅ Connected to MongoDB Atlas successfully!");
    }

    if (process.env.NODE_ENV !== "production") {
      app.listen(port, () => {
        console.log(`🚀 Server is running on http://localhost:${port}`);
      });
    }
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
  }
}

startServer();

export default app;
