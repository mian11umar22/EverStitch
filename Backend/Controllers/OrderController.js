const Order = require("../Models/OrderModel");
const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
  let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"EVERSTIICH" <${process.env.EMAIL}>`,
    to,
    subject,
    text,
  });
};

const createOrder = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      street,
      city,
      phone,
      userId,
      products,
    } = req.body;

    // create new order
    const newOrder = new Order({
      firstname,
      lastname,
      email,
      street,
      city,
      phone,
      userId,
      products,
    });

    const savedOrder = await newOrder.save();

    // ✅ Send confirmation email
    const productList = products
      .map((p, i) => `${i + 1}. ${p.name} (x${p.qty}) - $${p.price * p.qty}`)
      .join("\n");

    const message = `
Hi ${firstname},

Thank you for your order!

Here are your order details:
${productList}

We’ll notify you when your order is shipped.
Your order ID: ${savedOrder._id}

Regards,
EVERSTITCH Team
    `;

    await sendEmail(email, "Order Confirmation - StoreFront", message);

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to place order",
      error: error.message,
    });
  }
};

module.exports = { createOrder };
