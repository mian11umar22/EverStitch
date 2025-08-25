const nodemailer = require("nodemailer");
const NewsLetter = require("../Models/NewsLetter");
const dotenv = require("dotenv");
dotenv.config();

const sendEmail = async (to, subject, text) => {
  let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465, // try SSL first
    secure: true,
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"NewsLetter Subscription" <${process.env.EMAIL}>`,
    to,
    subject,
    text,
  });
};

exports.NewsLetter = async (req, res) => {
  try {
    console.log("Incoming body:", req.body);

    // ✅ support both Email and email (to avoid mismatch issues)
    const email = req.body.email || req.body.Email;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // ✅ Save correctly in lowercase field
    const newsletter = new NewsLetter({ email });
    await newsletter.save();

    // ✅ Send notification email to admin
    await sendEmail(
      process.env.NOTIFY_EMAIL,
      "New Newsletter Subscription",
      `A new user subscribed with email: ${email}`
    );

    // ✅ Send welcome email to subscriber
    await sendEmail(
      email,
      "Welcome to Our Newsletter",
      "Thanks for subscribing! You’ll now receive updates and exclusive offers."
    );

    res.status(200).json({
      message: "Subscribed successfully!",
    });
  } catch (err) {
    console.error("Error in Newsletter:", err);
    res.status(500).json({
      message: "Something went wrong",
      error: err.message,
    });
  }
};
