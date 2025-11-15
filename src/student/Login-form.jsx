// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function LoginForm() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [message, setMessage] = useState("");
// //   const navigate = useNavigate();

// //   const handleUserLogin = () => {
// //     if (!email || !password) {
// //       setMessage("⚠️ Please fill in both fields.");
// //       return;
// //     }

// //     if (
// //       email === "krishnakoirala2058@gmail.com" &&
// //       password === "krishna2058"
// //     ) {
// //       setMessage("✅ Login successful! Redirecting...");
// //       setTimeout(() => navigate("/layout/home"), 1000);
// //     } else {
// //       setMessage("❌ Invalid username or password.");
// //     }
// //   };

// //   return (
// //     <div className="flex justify-center items-center bg-blue-400 h-screen">
// //       <div className="p-6 border-2 border-black w-80 bg-white text-center rounded-xl shadow-md">
// //         <h1 className="underline underline-offset-2 mb-4 text-lg font-semibold">
// //           Login Form
// //         </h1>

// //         <div className="flex flex-col text-left">
// //           <label className="my-1">Username:</label>
// //           <input
// //             className="border-2 border-black rounded p-1"
// //             type="email"
// //             placeholder="Enter email"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //           />

// //           <label className="my-2">Password:</label>
// //           <input
// //             className="border-2 border-black rounded p-1"
// //             type="password"
// //             placeholder="Enter password"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //           />
// //         </div>

// //         {message && (
// //           <div className="mt-3 text-sm text-center text-red-500">{message}</div>
// //         )}

// //         <div className="flex justify-between mt-4">
// //           <button
// //             onClick={handleUserLogin}
// //             className="border-2 border-black hover:bg-red-500 cursor-pointer hover:text-white px-3 py-1 rounded"
// //           >
// //             User Login
// //           </button>

// //           <button
// //             onClick={() => navigate("/admin")}
// //             className="border-2 border-black hover:bg-red-500 cursor-pointer hover:text-white px-3 py-1 rounded"
// //           >
// //             Admin Login
// //           </button>
// //         </div>

// //         <div className="mt-4">
// //           <button
// //             onClick={() => navigate("/register")}
// //             className="text-blue-600 underline hover:text-blue-800"
// //           >
// //             New user? Register here
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

















// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     if (!email || !password) {
//       setMessage("⚠️ Please fill in both fields.");
//       return;
//     }

//     if (
//       email === "krishnakoirala2058@gmail.com" &&
//       password === "krishna2058"
//     ) {
//       setMessage("✅ Login successful! Redirecting...");
//       setTimeout(() => navigate("/layout/home"), 1000);
//     } else {
//       setMessage("❌ Invalid email or password.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 flex justify-center items-center p-4">
//       <div className="justify-center items-center w-full gap-6 flex max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-fadeIn">
//         <img className="w-92 h-92" src="studentimage.png" alt="" />
//         <div>
//           <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
//             Welcome Back
//           </h1>
//           <p className="text-center text-gray-500 mb-6">
//             Login to access your dashboard
//           </p>

//           <div className="flex flex-col gap-4">
//             <div>
//               <label className="block mb-1 font-medium text-gray-700">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               />
//             </div>

//             <div>
//               <label className="block mb-1 font-medium text-gray-700">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               />
//             </div>
//           </div>

//           {message && (
//             <div className="mt-4 text-center text-sm font-semibold text-red-500">
//               {message}
//             </div>
//           )}

//           <button
//             onClick={handleLogin}
//             className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
//           >
//             Login
//           </button>

//           <div className="flex justify-between mt-6 text-sm">
//             <button
//               onClick={() => navigate("/admin")}
//               className="text-blue-700 hover:underline"
//             >
//               Admin Login
//             </button>

//             <button
//               onClick={() => navigate("/register")}
//               className="text-blue-700 hover:underline"
//             >
//               New user? Register
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }










import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      setMessage("⚠️ Please fill in both fields.");
      return;
    }

    if (
      email === "krishnakoirala2058@gmail.com" &&
      password === "krishna2058"
    ) {
      setMessage("✅ Login successful! Redirecting...");
      setTimeout(() => navigate("/layout/home"), 1000);
    } else {
      setMessage("❌ Invalid email or password.");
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
              onClick={() => navigate("/register")}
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
