import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleAdminLogin = async () => {
    if (!email || !password) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "admin",
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(`❌ ${data.message}`);
        return;
      }

      setMessage("✅ Login successful!");
      setTimeout(() => navigate("/Layouta/homea"), 1200);
    } catch (error) {
      setMessage("❌ Server error.", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-3">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Admin Login
        </h1>
        <p className="text-gray-500 text-sm text-center mb-4">
          Enter your admin credentials
        </p>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
        />

        {message && (
          <div className="text-center text-sm text-red-500 mt-1">{message}</div>
        )}

        <button
          onClick={handleAdminLogin}
          className="w-full mt-3 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-md font-semibold"
        >
          Login
        </button>

        <div className="flex justify-center mt-2 text-sm text-yellow-700 font-medium">
          <button onClick={() => navigate("/")} className="hover:underline">
            Back to User Login
          </button>
        </div>
      </div>
    </div>
  );
}
