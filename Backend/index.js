const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
const ProductRoute = require("./Routes/ProductRoute");
const ContactRoute = require("./Routes/ContactRoute");
const AuthRoute = require("./Routes/AuthRoute");
const OrderRoute = require("./Routes/OrderRoute");

app.use("/api", ProductRoute);
app.use("/api", ContactRoute);
app.use("/api", AuthRoute);
app.use("/api", OrderRoute);

// db connection (cached for serverless)
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return; // agar already connected hai toh dobara mat connect karo
  try {
    await mongoose.connect(process.env.DB_HOST, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("✅ Database connected");
  } catch (err) {
    console.error("❌ Database connection failed:", err);
  }
};

connectDB();

// ❌ app.listen hatao
// ✅ Instead export app
module.exports = app;
