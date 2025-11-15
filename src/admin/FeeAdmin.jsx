// export default function FeeAdmin() {
//   return (
//     <div className="p-5">
//       <h1 className="text-xl font-bold mb-4">Student Fee Entry</h1>

//       <form className="space-y-4">
//         {/* Student Information */}
//         <label>Student Name</label>
//         <input name="studentName" />

//         <label>Class</label>
//         <input name="class" />

//         <label>Section</label>
//         <input name="section" />

//         <label>Roll No</label>
//         <input name="rollNo" />

//         <label>Date / Month</label>
//         <input type="month" name="date" />

//         {/* Fee Details */}
//         <label>Tuition Fee</label>
//         <input name="tuitionFee" type="number" />

//         <label>Exam Fee</label>
//         <input name="examFee" type="number" />

//         <label>Lab / Practical Fee</label>
//         <input name="labFee" type="number" />

//         <label>Library Fee</label>
//         <input name="libraryFee" type="number" />

//         <label>Sports Fee</label>
//         <input name="sportsFee" type="number" />

//         <label>Transport Fee</label>
//         <input name="transportFee" type="number" />

//         <label>Other Fees</label>
//         <input name="otherFee" type="number" />

//         <label>Total Fee</label>
//         <input name="totalFee" type="number" readOnly />

//         <label>Paid Amount</label>
//         <input name="paidAmount" type="number" />

//         <label>Due Amount</label>
//         <input name="dueAmount" type="number" readOnly />

//         <label>Payment Status</label>
//         <select name="paymentStatus">
//           <option value="">Select Status</option>
//           <option value="Paid">Paid</option>
//           <option value="Partial">Partial</option>
//           <option value="Due">Due</option>
//         </select>

//         <label>Payment Method</label>
//         <select name="paymentMethod">
//           <option value="">Select Method</option>
//           <option value="Cash">Cash</option>
//           <option value="Bank">Bank</option>
//           <option value="Online">Online</option>
//         </select>

//         <label>Remarks (Optional)</label>
//         <textarea name="remarks"></textarea>

//         <button className="bg-blue-600 text-white px-4 py-2 rounded">
//           Save Fee
//         </button>
//       </form>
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