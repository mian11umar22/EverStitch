import React, { useState, useEffect } from "react";
import { FiTruck } from "react-icons/fi";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [payment, setPayment] = useState("cod");
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    street: "",
    city: "",
    phone: "",
  });

  const [cart, setCart] = useState([]);
const navigate = useNavigate();
  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Totals
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = 10;
  const total = subtotal + shipping;

  const handlePlaceOrder = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      if (!token || !userId) {
        toast.error("Please log in before placing an order.");
        return;
      }

      // ✅ match backend schema
      const orderData = {
        firstname: formData.firstname,
        lastname: formData.lastname,
        email: formData.email,
        street: formData.street,
        city: formData.city,
        phone: formData.phone,
        userId,
        products: cart.map((item) => ({
          productId: item.productId, // must match Product _id in DB
          name: item.name,
          qty: item.qty,
        })),
      };

      const res = await axios.post(
        "http://localhost:5000/api/order",
        orderData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 201) {
        toast.success("Order placed successfully!");
        localStorage.removeItem("cart"); // clear cart
        navigate("/thank-you", { state: { orderId: res.data.order._id } });

        setCart([]);
      }
    } catch (error) {
      console.error("Order Error:", error);
      toast.error("Failed to place order. Try again!");
    }
  };

  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Delivery Info */}
        <div>
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            DELIVERY <span className="text-orange-500">INFORMATION</span>
          </h2>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                placeholder="First name"
                className="w-full border rounded-md px-3 py-2 text-sm"
              />
              <input
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                placeholder="Last name"
                className="w-full border rounded-md px-3 py-2 text-sm"
              />
            </div>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            <input
              name="street"
              value={formData.street}
              onChange={handleChange}
              placeholder="Street"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
          </form>
        </div>

        {/* Right: Cart Totals + Payment */}
        <div>
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            CART <span className="text-orange-500">TOTALS</span>
          </h2>

          <div className="border rounded-md p-6 bg-white shadow-sm">
            <div className="flex justify-between mb-3 text-sm">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-3 text-sm">
              <span>Shipping Fee</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <h3 className="mt-8 mb-4 text-base font-semibold flex items-center gap-2">
            PAYMENT <span className="text-orange-500">METHOD</span>
          </h3>
          <label className="flex items-center gap-3 border rounded-md px-4 py-2 cursor-pointer hover:border-orange-500 transition">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={payment === "cod"}
              onChange={() => setPayment("cod")}
            />
            <FiTruck className="h-5 w-5 text-green-600" />
            Cash on Delivery
          </label>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md shadow-md transition"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </section>
  );
}
