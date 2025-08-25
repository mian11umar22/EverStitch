import { useContext, useMemo } from "react";
import { CartContext } from "../CartContext/CartContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, deleteProduct } =
    useContext(CartContext);
  const navigate = useNavigate();

  const total = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2),
    [cart]
  );

  const handleProceedCheckout = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in to continue.");
      navigate("/login"); // redirect to your login page
      return;
    }
    // logged in
    navigate("/checkout"); // change to your actual checkout route
  };

  return (
    <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-6">Your cart is empty 🛒</p>
          <Link
            to="/collection"
            className="inline-block px-6 py-3 bg-orange-500 text-white font-medium rounded-md hover:bg-orange-600 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item._id + item.selectedSize}
              className="flex items-center justify-between bg-white shadow p-4 rounded-lg"
            >
              {/* Product */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md border"
                />
                <div>
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-500">
                    Size: {item.selectedSize}
                  </p>
                  <p className="text-sm text-gray-700 font-medium">
                    Price: ${item.price}
                  </p>
                </div>
              </div>

              {/* Qty */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQty(item)}
                  className="px-3 py-1 border rounded-md hover:bg-gray-100 disabled:opacity-50"
                  disabled={item.qty <= 1}
                >
                  -
                </button>
                <span className="font-medium">{item.qty}</span>
                <button
                  onClick={() => increaseQty(item)}
                  className="px-3 py-1 border rounded-md hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => deleteProduct(item)}
                className="text-red-500 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Summary */}
          <div className="border-t pt-6 text-right">
            <h3 className="text-xl font-semibold mb-4">Cart Summary</h3>
            <p className="text-lg font-medium">Total: ${total}</p>

            <button
              onClick={handleProceedCheckout}
              className="mt-4 px-6 py-3 bg-orange-500 text-white font-medium rounded-md hover:bg-orange-600 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
