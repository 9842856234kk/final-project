import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const handleLogin = async () => {
    if (!email || !password) {
      setMessage("⚠️ Please fill in both fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(`❌ ${data.message}`);
        return;
      }

      setMessage("✅ Login successful! Redirecting...");
      setTimeout(() => navigate("/layout/home"), 1000);
    } catch {
      setMessage("❌ Server error. Try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-500 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex overflow-hidden">
        {/* Left Image */}
        <div className="hidden md:block w-1/2">
          <img
            src="studentimage.png"
            alt="Login"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center gap-6">
          {/* Top Eye-Catching Text */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-500 text-lg mb-6">
            Login to access your dashboard
          </p>

          {/* Email Input */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-2xl text-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-2xl text-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            />
          </div>

          {/* Message */}
          {message && (
            <div className="text-center text-sm font-semibold text-red-500">
              {message}
            </div>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-semibold shadow-lg transition"
          >
            Login
          </button>

          {/* Links */}
          <div className="flex justify-between mt-4 text-sm text-purple-700 font-medium">
            <button
              onClick={() => navigate("/admin")}
              className="hover:underline"
            >
              Admin Login
            </button>
            <button
              onClick={() => navigate("/user-registration")}
              className="hover:underline"
            >
              New user? Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
