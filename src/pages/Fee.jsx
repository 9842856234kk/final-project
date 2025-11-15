// export default function Fee() {
//   return (
//     <div className="flex justify-center bg-blue-100 items-center flex-col h-screen">
//       <div className="h-max w-max p-5 rounded-2xl border border-gray-300 shadow-lg bg-white text-center ">
//         <div className="p-2 underline">Fee detail</div>
//         <div className="text-left">
//           <label htmlFor="name">Student name:</label> <br />
//           <input className="border-1" type="text" />
//         </div>
//         <div className="text-left">
//           <br />
//           <label htmlFor="number">Amount:</label>
//           <br />
//           <input className="border-1" type="number" name="" id="" />
//         </div>{" "}
//         <br />
//         <div>
//           <button className="border p-2 text-white rounded bg-green-500 cursor-pointer hover:bg-red-500">
//             Submit
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }












import React, { useState } from "react";

export default function FeeSection() {
  const [studentId, setStudentId] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [amount, setAmount] = useState("");
  const [history, setHistory] = useState([]);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handlePayment = () => {
    if (!studentId || !selectedMonth || !amount) return;

    const newRecord = {
      id: history.length + 1,
      studentId,
      month: selectedMonth,
      amount,
      date: new Date().toLocaleDateString(),
    };

    setHistory([newRecord, ...history]);

    setAmount("");
    setSelectedMonth("");
  };

  return (
    <div className="w-full p-6">
      <h1 className="text-3xl font-semibold mb-6">Fee Management</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">Pay Fee</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

          <div>
            <label className="block mb-1 font-medium text-sm">
              Select Month
            </label>
            <select
              className="w-full h-12 px-4 rounded-xl border"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="">Choose Month</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium text-sm">Fee Amount</label>
            <input
              type="number"
              className="w-full h-12 px-4 rounded-xl border"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={handlePayment}
            className="px-8 py-3 bg-green-600 text-white rounded-xl text-lg shadow-md hover:bg-green-700"
          >
            Pay Fee
          </button>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4">Fee History</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">#</th>
                <th className="p-3 border">Student ID</th>
                <th className="p-3 border">Month</th>
                <th className="p-3 border">Amount</th>
                <th className="p-3 border">Paid On</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No payment history available.
                  </td>
                </tr>
              ) : (
                history.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="p-3 border">{record.id}</td>
                    <td className="p-3 border">{record.studentId}</td>
                    <td className="p-3 border">{record.month}</td>
                    <td className="p-3 border">Rs. {record.amount}</td>
                    <td className="p-3 border">{record.date}</td>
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