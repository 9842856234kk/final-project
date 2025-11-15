// import React from "react";
// import { Link } from "react-router-dom";

// export default function SidebarA({ isOpen }) {
//   return (
//     <div
//       className={`bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl h-full text-center text-white p-6 transition-all duration-500 overflow-hidden ${
//         isOpen ? "w-64" : "w-0"
//       }`}
//     >
//       <div
//         className={`${
//           isOpen ? "opacity-100" : "opacity-0"
//         } transition-opacity duration-500`}
//       >
//         <div className="text-2xl font-bold mb-10 border-b border-gray-600 pb-3">
//           Admin Panel
//         </div>

//         <div className="flex flex-col space-y-5">
//           <Link to="homea">
//             <div className="hover:bg-slate-100 hover:text-slate-900 border border-slate-400 p-3 rounded-lg shadow-md cursor-pointer transition-all duration-300">
//               Home
//             </div>
//           </Link>
//           <Link to="resulta">
//             <div className="hover:bg-slate-100 hover:text-slate-900 border border-slate-400 p-3 rounded-lg shadow-md cursor-pointer transition-all duration-300">
//               Result
//             </div>
//           </Link>
//           <Link to="homeworka">
//             <div className="hover:bg-slate-100 hover:text-slate-900 border border-slate-400 p-3 rounded-lg shadow-md cursor-pointer transition-all duration-300">
//               Homework
//             </div>
//           </Link>
//           <Link to="feea">
//             <div className="hover:bg-slate-100 hover:text-slate-900 border border-slate-400 p-3 rounded-lg shadow-md cursor-pointer transition-all duration-300">
//               Fee
//             </div>
//           </Link>
//           <Link to="attendencea">
//             <div className="hover:bg-slate-100 hover:text-slate-900 border border-slate-400 p-3 rounded-lg shadow-md cursor-pointer transition-all duration-300">
//               Attendence
//             </div>
//           </Link>
//         </div>

//         <div className="mt-12">
//           <Link to="/admin">
//             <div className="bg-red-600 hover:bg-red-700 border border-slate-400 p-3 rounded-lg shadow-md cursor-pointer transition-all duration-300">
//               Logout
//             </div>
//           </Link>
//         </div>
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

