import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserRegistration() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegistration = async () => {
    if (!email || !password || !confirm) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }
    if (password !== confirm) {
      setMessage("❌ Passwords do not match.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "admin",
          email,
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) return setMessage(data.message);

      setMessage("✅ User registered successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setMessage("❌ Server error", err);
    }
  };

  return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Admin Registration
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded-md mb-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded-md mb-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-2 border rounded-md mb-3"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        {message && <p className="text-center mb-2 text-red-600">{message}</p>}

        <button
          onClick={handleRegistration}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Register
        </button>

        {/* Back to login */}
        <button
          onClick={() => navigate("/")}
          className="w-full text-blue-700 mt-3"
        >
          Back to Login
        </button>

        {/* NEW: Admin Registration Link */}
        <div className="text-center mt-4">
          <button
            onClick={() => navigate("/user-registration")}
            className="text-sm text-blue-700 font-semibold hover:underline"
          >
            ➤ user Registration
          </button>
        </div>
      </div>
    </div>
  );
}
