// export default function HomeAdmin() {
//   return (
//     <div>
//       <h1>Click other button to manage data</h1>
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
  FaUserCog,
} from "react-icons/fa";

const HomePage = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}

        {/* Dashboard Content */}
        <main className="p-6 flex-1 overflow-auto">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Dashboard
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transform transition">
              <h3 className="text-gray-700 text-lg font-semibold mb-2">
                Total Students
              </h3>
              <p className="text-2xl font-bold text-indigo-600">120</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transform transition">
              <h3 className="text-gray-700 text-lg font-semibold mb-2">
                Exams Scheduled
              </h3>
              <p className="text-2xl font-bold text-green-600">5</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transform transition">
              <h3 className="text-gray-700 text-lg font-semibold mb-2">
                Pending Fees
              </h3>
              <p className="text-2xl font-bold text-red-500">20</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transform transition">
              <h3 className="text-gray-700 text-lg font-semibold mb-2">
                Homework Assigned
              </h3>
              <p className="text-2xl font-bold text-yellow-500">35</p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/add-student"
              className="bg-indigo-500 text-white px-6 py-3 rounded shadow hover:bg-indigo-600 transition"
            >
              Add Student
            </Link>
            <Link
              to="/add-result"
              className="bg-green-500 text-white px-6 py-3 rounded shadow hover:bg-green-600 transition"
            >
              Add Result
            </Link>
            <Link
              to="/view-fee"
              className="bg-red-500 text-white px-6 py-3 rounded shadow hover:bg-red-600 transition"
            >
              View Fee
            </Link>
            <Link
              to="/view-homework"
              className="bg-yellow-500 text-white px-6 py-3 rounded shadow hover:bg-yellow-600 transition"
            >
              Homework
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomePage;
