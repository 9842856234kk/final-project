// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// export default function Sidebar({ children }) {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <div
//         className={`bg-slate-900 h-screen p-8 text-center transition-all duration-500 ${
//           isOpen ? "w-72" : "w-0 overflow-hidden"
//         }`}
//       >
//         <div className="text-white text-2xl p-2 mx-4">Add required data:</div>
//         <Link to="Home">
//           <div className="hover:bg-white border border-white hover:text-black text-white p-2 mx-4 my-6 hover:cursor-pointer">
//             Home
//           </div>
//         </Link>
//         <Link to="Result">
//           <div className="hover:bg-white border border-white hover:text-black text-white p-2 mx-4 my-6 hover:cursor-pointer">
//             Result
//           </div>
//         </Link>
//         <Link to="Homework">
//           <div className="hover:bg-white border border-white hover:text-black text-white p-2 mx-4 my-6 hover:cursor-pointer">
//             Homework
//           </div>
//         </Link>
//         <Link to="Fee">
//           <div className="hover:bg-white border border-white hover:text-black text-white p-2 mx-4 my-6 hover:cursor-pointer">
//             Fee
//           </div>
//         </Link>
//         <Link to="Attendence">
//           <div className="hover:bg-white border border-white hover:text-black text-white p-2 mx-4 my-6 hover:cursor-pointer">
//             Attendence
//           </div>
//         </Link>
//         <br />
//         <Link to="/">
//           <div className="hover:bg-white border border-white hover:text-black text-white p-2 mx-4 my-6 hover:cursor-pointer">
//             Log-out
//           </div>
//         </Link>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 transition-all duration-500 bg-blue-100 min-h-screen relative">
//         {/* 3-line Hamburger Button */}
//         <div className="h-15 border bg-slate-900">
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="absolute top-4 left-4 text-black cursor-pointer text-3xl bg-white rounded-md px-2 shadow-md hover:bg-gray-200"
//           >
//             ☰
//           </button>
//         </div>

//         {/* Page content area */}
//         <div className="p-10 mt-10">{children}</div>
//       </div>
//     </div>
//   );
// }












import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaClipboardList,
  FaBook,
  FaMoneyBill,
  FaCalendarCheck,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between min-h-screen">
      <div className="p-6">
        <nav className="flex flex-col gap-4">
          <Link
            to="/layout/home"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaHome /> Home
          </Link>
          <Link
            to="/layout/result"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaClipboardList /> Result
          </Link>
          <Link
            to="/layout/homework"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaBook /> Homework
          </Link>
          <Link
            to="/layout/fee"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaMoneyBill /> Fee
          </Link>
          <Link
            to="/layout/attendance"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaCalendarCheck /> Attendance
          </Link>
        </nav>
      </div>
      <div className="p-6">
        <Link
          to="/"
          className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
        >
          <FaSignOutAlt /> Log-out
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
