import { useState } from "react";
import { toast } from "react-hot-toast";

export default function NewsLetter() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/NewsLetter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Thanks For Subscription");
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (err) {
      toast.error("Server error");
    }
  };

  return (
    <div className="bg-white py-16">
      <form onSubmit={handleSubmit}>
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-black">
            Subscribe now & get <span className="text-orange-500">20% off</span>
          </h2>

          <p className="mt-3 text-gray-600">
            Be the first to know about our latest arrivals, exclusive deals, and
            style updates. Join our community and save on your next purchase.
          </p>

          <div className="mt-6 flex rounded-lg overflow-hidden border border-gray-300">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 text-gray-800 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-orange-500 text-white font-semibold px-6 hover:bg-orange-600 transition"
            >
              SUBSCRIBE
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
