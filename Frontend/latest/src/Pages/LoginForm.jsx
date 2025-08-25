import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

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
    if (!form.password) newErrors.password = "Password is required";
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
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem("token", data.token);
          localStorage.setItem("userId", data.id);
      toast.success("Login successful!");
      navigate("/");
    } else {
      toast.error(data.message || "Login failed.");
      setErrors((prev) => ({
        ...prev,
        email: data.field === "email" ? data.message : prev.email,
        password: data.field === "password" ? data.message : prev.password,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm text-center">
        {/* Logo */}

        <h2 className="text-lg font-semibold mb-6 text-[#1a2343]">
          Welcome Back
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
                autoComplete="username"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center">
              <label
                htmlFor="password"
                className="text-sm mb-1 block text-gray-700 font-medium"
              >
                Password *
              </label>
              <Link to="/forgot-password">
                {" "}
                <button className="text-xs text-orange-500 hover:underline">
                  Forgot password?
                </button>
              </Link>
            </div>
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
                autoComplete="current-password"
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center text-xs gap-2">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="mt-0.5"
            />
            <label htmlFor="remember" className="text-gray-700 select-none">
              Remember me
            </label>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-md text-sm font-medium mt-2 bg-[#ff9906] hover:bg-[#e68a05] text-white transition-colors duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Sign up link */}
        <p className="mt-6 text-sm text-gray-700 text-center">
          Don&apos;t have an account?{" "}
          <Link to="/signup">
            <button className="text-[#ff9906] hover:underline">Sign up</button>
          </Link>
        </p>
      </div>
    </div>
  );
};
export default LoginForm;