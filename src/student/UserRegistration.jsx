import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserRegistration() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState("user"); // ✅ FIX
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async () => {
    setMessage("");

    if (!email || !password || !confirm) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    if (password !== confirm) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          role, // ✅ SEND SELECTED ROLE
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Registration failed");
        return;
      }

      setMessage("✅ Registration successful");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("❌ Server not responding");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4">
          User Registration
        </h2>

        <input
          className="w-full border p-2 mb-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2 mb-2 rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2 mb-3 rounded"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        {/* 🔽 ROLE SELECT */}
        <label className="block mb-1 font-medium">Register As</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-3 rounded w-full mb-4"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {message && <p className="text-center mb-2 text-red-600">{message}</p>}

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p
          className="text-center text-blue-600 mt-4 cursor-pointer"
          onClick={() => navigate("/")}
        >
          Back to Login
        </p>
      </div>
    </div>
  );
}
