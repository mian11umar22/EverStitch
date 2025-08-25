import React, { useState } from "react";
import { FaEnvelope, FaUser, FaPhone, FaLock } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const SignupForm = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    full_name: "",
    phone: "",
    password: "",
    confirmPassword: "",
    accepted: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error on change
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.full_name) newErrors.full_name = "Full name is required";
    if (!form.phone) newErrors.phone = "Phone number is required";
    else if (!/^\d{11}$/.test(form.phone))
      newErrors.phone = "Phone number must be 11 digits";
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!form.accepted) {
      newErrors.accepted = "You must accept the terms";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please fill all fields correctly.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Signup successful!");
        setForm({
          email: "",
          full_name: "",
          phone: "",
          password: "",
          confirmPassword: "",
          accepted: false,
        });
        setErrors({});
        navigate("/login");
      } else {
        toast.error(data.message || "Signup failed.");
      }
    } catch (err) {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <Toaster position="top-center" />
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm text-center">
        <h2 className="text-lg font-semibold mb-6 text-gray-800">
          Create an Account
        </h2>

        <form className="text-left space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="text-sm mb-1 block text-gray-700 font-medium"
            >
              Email Address *
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-gray-400 text-sm" />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className={`w-full pl-10 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 ${
                  errors.email ? "border-red-300" : "border-gray-300"
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="text-sm mb-1 block text-gray-700 font-medium"
            >
              Full Name *
            </label>
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-400 text-sm" />
              <input
                type="text"
                name="full_name"
                placeholder="John Doe"
                value={form.full_name}
                onChange={handleChange}
                className={`w-full pl-10 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 ${
                  errors.full_name ? "border-red-300" : "border-gray-300"
                }`}
              />
            </div>
            {errors.full_name && (
              <p className="mt-1 text-xs text-red-600">{errors.full_name}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="text-sm mb-1 block text-gray-700 font-medium"
            >
              Phone Number *
            </label>
            <div className="relative">
              <FaPhone className="absolute left-3 top-3 text-gray-400 text-sm" />
              <input
                type="tel"
                name="phone"
                placeholder="03331234567"
                value={form.phone}
                onChange={handleChange}
                className={`w-full pl-10 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 ${
                  errors.phone ? "border-red-300" : "border-gray-300"
                }`}
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          {/* Password + Confirm Password */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label
                htmlFor="password"
                className="text-sm mb-1 block text-gray-700 font-medium"
              >
                Password *
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3 text-gray-400 text-sm" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••"
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 ${
                    errors.password ? "border-red-300" : "border-gray-300"
                  }`}
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>
            <div className="w-1/2">
              <label
                htmlFor="confirmPassword"
                className="text-sm mb-1 block text-gray-700 font-medium"
              >
                Confirm Password *
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3 text-gray-400 text-sm" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 ${
                    errors.confirmPassword
                      ? "border-red-300"
                      : "border-gray-300"
                  }`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start text-xs gap-2">
            <input
              type="checkbox"
              name="accepted"
              checked={form.accepted}
              onChange={handleChange}
              className={`mt-1 ${errors.accepted ? "border-red-300" : ""}`}
            />
            <label className="text-left">
              I accept the terms and conditions
              <br />
              <span className="text-gray-500">
                By creating an account, you agree to our{" "}
                <a href="#" className="text-orange-500 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-orange-500 hover:underline">
                  Privacy Policy
                </a>
                .
              </span>
              {errors.accepted && (
                <p className="mt-1 text-xs text-red-600">{errors.accepted}</p>
              )}
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md text-sm font-medium mt-2 transition-colors duration-200 ${
              !loading
                ? "bg-[#ff9906] hover:bg-[#e68a05] text-white"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login">
            <button className="text-[#ff9906] hover:underline">Sign in</button>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;
