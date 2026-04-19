import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaClipboardList,
  FaBook,
  FaMoneyBill,
  FaCalendarCheck,
  FaSignOutAlt,
  FaUserGraduate,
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
            to="/layout/admission"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaUserGraduate className="text-xl" />
            Admission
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
          className="flex items-center gap-3 p-3 mb-10 hover:bg-gray-700 rounded"
        >
          <FaSignOutAlt /> Log-out
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
