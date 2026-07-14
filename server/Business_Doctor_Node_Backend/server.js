// server.js
import express from "express";
import cors from "cors";
import multer from "multer";

import axios from "axios";
import FormData from "form-data";
import dotenv from "dotenv";
dotenv.config();

// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

import { connectDB } from "./db.js";
import userRoute from "./routes/user-route.js";
import projectRoute from "./routes/projectRoutes.js";
import chatRoute from "./routes/chatRoutes.js";
import stripeRoute from "./routes/stripeRoute.js";
import userChatRoute from "./routes/userChatRoute.js";
import mongoose from "mongoose";

import fs from "fs";

// Initialize express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// const PYTHON_API_BASE = "http://127.0.0.1:8000"; // Your FastAPI backend

const upload = multer({ dest: "upload/" });

// 📤 Upload file to Python backend
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file.path;
    const originalName = req.file.originalname;

    const form = new FormData();
    form.append("file", fs.createReadStream(filePath), originalName);

    const response = await axios.post(
      `${process.env.PYTHON_API_BASE}/upload`,
      form,
      {
        headers: form.getHeaders(),
      }
    );

    // Cleanup temp file
    fs.unlinkSync(filePath);

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/query", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const response = await axios.post(`${process.env.PYTHON_API_BASE}/query`, {
      question: question,
    });

    res.json(response.data); // Send the answer back to the frontend
  } catch (err) {
    res.status(500).json({ error: err.response?.data?.error || err.message });
  }
});

// app.get('/subscribe', async (req, res) => {
//   const plan = req.query.plan

//   if(!plan){
//     return res.send('Subscription plan not found')
//   }

//   let priceId

//   switch (plan.toLowerCase()){
//     case 'starter':
//       priceId = 'price_1RxN4GRoAWhD6QEaiCLRTl5u'
//       break

//       case 'pro':
//         priceId = 'price_1RxOxdRoAWhD6QEa8SMg93SM'
//         break

//       default:
//         return res.send('Subscription plan not found')

//   }

//   try {
//     const session = await stripe.checkout.sessions.create({
//       mode: 'payment',
//       line_items: [
//         {
//           price: priceId,
//           quantity: 1,
//         },
//       ],
//       success_url: `${process.env.BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${process.env.BASE_URL}/cancel`,
//     });

//     // 👉 Send user to Stripe checkout
//     return res.redirect(session.url);
//   } catch (error) {
//     console.error('Stripe error:', error.message);
//     return res.status(500).send('An error occurred creating the session.');
//   }
// });

// app.get('/success', async (req, res) => {
//   const session = await stripe.checkout.sessions.retrieve(req.query.session_id);

//   console.log(session)

//   res.send('Subscribed successfully')
// });

// app.get('/cancel', (req,res)=> {
//   res.redirect('/');
// })
// Enhance CORS configuration
app.use(cors());

// // Handle preflight requests
// app.options('*', cors());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// Add this right after your CORS middleware
app.use((req, res, next) => {
  console.log(
    `📍 ${new Date().toISOString()} ${req.method} ${req.originalUrl}`
  );
  next();
});

//user route
app.use("/api/v1/user", userRoute);

//project route
app.use("/api/v1/projects", projectRoute);

// //chat route
app.use("/api/v1/chats", chatRoute);

// stripe integration route
app.use("/api/v1/stripe", stripeRoute);

app.use("/api/v1/userchat", userChatRoute);

// // Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// Start server
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      //console.log(`🔍 Health check: http://localhost:${PORT}/health`);
    });
  })
  .catch((err) => {
    console.error("❌ Server initialization failed:", err);
    process.exit(1);
  });
