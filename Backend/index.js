const express = require("express");
const app = express();
const dotenv = require("dotenv");
const { default: mongoose } = require("mongoose");
dotenv.config();
const port = process.env.PORT || 8000;
const cors = require("cors");
app.use(cors());
// necessary middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const ProductRoute = require("./Routes/ProductRoute");
const ContactRoute = require("./Routes/ContactRoute");
const AuthRoute = require("./Routes/AuthRoute");
const OrderRoute= require("./Routes/OrderRoute");
app.use("/api", ProductRoute);
app.use("/api",ContactRoute);
app.use("/api",AuthRoute); 
app.use("/api",OrderRoute); 

//db connection
mongoose
  .connect(process.env.DB_HOST)
  .then(() => {
    console.log("OH database connect kar li oo🎊");
  })
  .catch(() => {
    console.log("Error agya 💀");
  });

//server connection
app.listen(port, () => {
  console.log(`the server is connected to port ${port}`);
});
