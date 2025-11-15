import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !password || !confirm) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }
    if (password !== confirm) {
      setMessage("❌ Passwords do not match.");
      return;
    }
    setMessage(`✅ ${role} registered successfully! Redirecting...`);
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-500 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg flex overflow-hidden h-[85vh]">
        {/* Left Image */}
        <div className="hidden md:block w-1/2">
          <img
            src="register.png"
            alt="Register"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-center gap-3 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Register</h1>
          <p className="text-gray-500 text-sm mb-4">
            Fill in your details to get started
          </p>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />

          {message && (
            <div className="text-center text-sm text-red-500 mt-1">
              {message}
            </div>
          )}

          <button
            onClick={handleRegister}
            className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-md font-semibold shadow transition"
          >
            Register
          </button>

          <div className="flex justify-center mt-2 text-sm text-purple-700 font-medium">
            <button onClick={() => navigate("/")} className="hover:underline">
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
