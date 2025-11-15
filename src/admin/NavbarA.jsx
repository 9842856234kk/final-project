// import React, { useRef, useState, useEffect } from "react";
// import admin from "/admin.jpg";
// import { FaBars } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function NavbarA({ toggleSidebar }) {
//   const dropdownRef = useRef();
//   const [showDropdown, setShowDropdown] = useState(false);
//   const navigate = useNavigate();

//   // CLOSE DROPDOWN WHEN CLICKED OUTSIDE
//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setShowDropdown(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div className="bg-slate-900 text-white p-4 flex items-center justify-between shadow-lg sticky top-0 z-50">
//       {/* Left Section */}
//       <div className="flex items-center space-x-4">
//         <button
//           onClick={toggleSidebar}
//           className="text-2xl cursor-pointer bg-white text-slate-900 rounded-md px-3 py-2 shadow-md hover:bg-gray-200 transition-all duration-300"
//         >
//           <FaBars />
//         </button>
//         <h2 className="text-lg font-semibold tracking-wide">Admin Dashboard</h2>
//       </div>

//       {/* Right Section */}
//       <div className="flex items-center space-x-6">
//         <div className="hidden sm:block text-right">
//           <p className="text-sm text-gray-300">Welcome, Admin</p>
//           <p className="text-xs text-gray-400">Administrator</p>
//         </div>

//         <div className="flex items-center space-x-3">
//           <img
//             className="h-10 w-10 rounded-full border-2 border-white shadow-md"
//             src={admin}
//             alt="Admin"
//           />

//           {/* DROPDOWN */}
//           <div className="hidden sm:block relative" ref={dropdownRef}>
//             <button
//               onClick={() => setShowDropdown((prev) => !prev)}
//               className="cursor-pointer"
//             >
//               <h2 className="font-semibold text-gray-200 text-sm cursor-pointer">
//                 Settings ⚙️
//               </h2>
//             </button>

//             {showDropdown && (
//               <div className="absolute right-0 mt-2 w-40 bg-white text-black shadow-md rounded-md p-2">
//                 <button
//                   onClick={() => navigate("/adminlogin")}
//                   className="block w-full text-left px-3 py-2 hover:bg-gray-200 cursor-pointer"
//                 >
//                   Home Page
//                 </button>

//                 <button
//                   onClick={() => navigate("/admin")}
//                   className="block w-full text-left px-3 py-2 hover:bg-gray-200 cursor-pointer"
//                 >
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }












// import { IoSettingsSharp } from "react-icons/io5";

// export default function Navbar() {
//   return (
//     <div className=" text-center items-center">
//       <div className="text-center items-center bg-slate-900 flex justify-between h-15">
      
//         <div className="text-bold text-gray-200 text-2xl">User-panel</div>
//         <div className="flex justify-center text-white gap-2 items-center pr-4">
//           <IoSettingsSharp />
//           <span> Setting </span>
//         </div>
//       </div>
//     </div>
//   );
// }












import React from "react";
import { FaUserCog } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">User Panel</h1>
      <div className="flex items-center gap-4">
        <FaUserCog className="text-gray-700 text-xl cursor-pointer hover:text-gray-900 transition-colors duration-300" />
        <span className="text-gray-700 font-medium cursor-pointer hover:text-gray-900 transition-colors duration-300">
          Setting
        </span>
      </div>
    </header>
  );
};

export default Navbar;
