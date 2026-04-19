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
import { GrUserAdmin } from "react-icons/gr";
import { RiRemoteControl2Fill } from "react-icons/ri";
import { MdSubject } from "react-icons/md";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between min-h-screen">
      <div className="p-6">
        <nav className="flex flex-col gap-4">
          <Link
            to="/layouta/homea"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaHome /> Home
          </Link>
          <Link
            to="/layouta/Class-Subject"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <MdSubject /> Class-Subject-term
          </Link>
          <Link
            to="/layouta/Admissiona"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaUserGraduate /> Student-Admission
          </Link>
          <Link
            to="/layouta/Teachersa"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <GrUserAdmin /> Teachers-Admission
          </Link>
          <Link
            to="/layouta/ResultByTeachers"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaClipboardList />
            Teacher-Marks-Entry
          </Link>
          <Link
            to="/layouta/resulta"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaClipboardList />
            All-Marks-Entry
          </Link>
          <Link
            to="/layouta/resultahistory"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <RiRemoteControl2Fill /> Result-History
          </Link>
          <Link
            to="/layouta/homeworka"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaBook /> Homework
          </Link>
          <Link
            to="/layouta/feea"
            className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded"
          >
            <FaMoneyBill /> Fee
          </Link>
          <Link
            to="/layouta/attendancea"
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
