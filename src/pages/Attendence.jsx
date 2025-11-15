// export default function Attendence() {
//   return (
//     <div className="flex justify-center items-center bg-blue-100 h-screen">
//       <div className="h-90 w-80 rounded-2xl shadow-lg p-4 bg-white border border-gray-300">
//         <div className="text-center underline">Attendence</div>
//         <br />
//         <div>
//           <label htmlFor="name">Name</label>
//           <br />
//           <input className="border" type="text" name="" id="" />
//           <br />
//         </div>
//         <br />
//         <div>
//           <label htmlFor="Rollno">Class:</label>
//           <br />
//           <input className="border" type="number" name="" id="" />
//           <br />
//         </div>
//         <br />
//         <div>
//           <label htmlFor="Rollno">Rollno:</label>
//           <br />
//           <input className="border" type="number" name="" id="" />
//           <br />
//         </div>
//         <br />
//         <div className="flex justify-center">
//           <button className="hover:bg-red-500 text-center text-white rounded bg-green-500 cursor-pointer p-2 border">
//             Submit
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

















import React, { useState } from "react";

export default function AttendanceSection() {
  const [studentId, setStudentId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [attendance, setAttendance] = useState([]);
  const [status, setStatus] = useState("present");

  const markAttendance = () => {
    if (!studentId || !selectedDate) return;

    const newRecord = {
      id: attendance.length + 1,
      studentId,
      date: selectedDate,
      status,
    };

    setAttendance([newRecord, ...attendance]);
    setSelectedDate("");
  };

  return (
    <div className="w-full p-6">
      <h1 className="text-3xl font-semibold mb-6">Attendance Management</h1>

      {/* Mark Attendance */}
      <div className="bg-white shadow-xl rounded-2xl p-6 mb-10 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4">Mark Attendance</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Student ID */}
          <div>
            <label className="block mb-1 font-medium text-sm">Student ID</label>
            <input
              type="text"
              className="w-full h-12 px-4 rounded-xl border"
              placeholder="Enter Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
          </div>

          {/* Select Date */}
          <div>
            <label className="block mb-1 font-medium text-sm">
              Select Date
            </label>
            <input
              type="date"
              className="w-full h-12 px-4 rounded-xl border"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Select Status */}
          <div>
            <label className="block mb-1 font-medium text-sm">Status</label>
            <select
              className="w-full h-12 px-4 rounded-xl border"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={markAttendance}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg shadow-md hover:bg-blue-700"
          >
            Mark Attendance
          </button>
        </div>
      </div>

      {/* Attendance History */}
      <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4">Attendance History</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-100 text-sm">
                <th className="p-3 border">#</th>
                <th className="p-3 border">Student ID</th>
                <th className="p-3 border">Date</th>
                <th className="p-3 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No attendance records available.
                  </td>
                </tr>
              ) : (
                attendance.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="p-3 border">{record.id}</td>
                    <td className="p-3 border">{record.studentId}</td>
                    <td className="p-3 border">{record.date}</td>
                    <td
                      className={`p-3 border font-semibold ${
                        record.status === "present"
                          ? "text-green-600"
                          : record.status === "absent"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {record.status.charAt(0).toUpperCase() +
                        record.status.slice(1)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}