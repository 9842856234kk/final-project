// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleAdminLogin = () => {
//     if (!email || !password) {
//       setMessage("⚠️ Please fill all fields.");
//       return;
//     }

//     if (email === "admin@gmail.com" && password === "admin123") {
//       setMessage("✅ Admin login successful!");
//       setTimeout(() => navigate("/Layouta"), 1000);
//     } else {
//       setMessage("❌ Invalid admin credentials.");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center bg-yellow-400 h-screen">
//       <div className="p-6 border-2 border-black w-80 bg-white text-center rounded-xl shadow-md">
//         <h1 className="underline underline-offset-2 mb-4 text-lg font-semibold">
//           Admin Login
//         </h1>

//         <input
//           type="email"
//           placeholder="Admin Email"
//           className="border-2 border-black rounded p-1 mb-3 w-full"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="border-2 border-black rounded p-1 mb-3 w-full"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {message && <div className="text-sm text-red-500 mb-3">{message}</div>}

//         <button
//           onClick={handleAdminLogin}
//           className="border-2 border-black hover:bg-green-500 hover:text-white cursor-pointer px-3 py-1 rounded"
//         >
//           Login
//         </button>

//         <div className="mt-3">
//           <button
//             onClick={() => navigate("/")}
//             className="text-blue-600 underline  cursor-pointer hover:text-blue-800"
//           >
//             Back to User Login
//           </button>
//         </div>
//       </div>
//     </div>
//   );
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleAdminLogin = () => {
    if (!email || !password) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }

    if (email === "admin@gmail.com" && password === "admin123") {
      setMessage("✅ Admin login successful!");
      setTimeout(() => navigate("/Layout/home"), 1000);
    } else {
      setMessage("❌ Invalid admin credentials.");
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
          className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-yellow-500 focus:outline-none transition"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-yellow-500 focus:outline-none transition"
        />

        {message && (
          <div className="text-center text-sm text-red-500 mt-1">{message}</div>
        )}

        <button
          onClick={handleAdminLogin}
          className="w-full mt-3 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-md font-semibold shadow transition"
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
