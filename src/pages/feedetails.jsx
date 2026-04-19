import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const MONTHS = [
  "Baishakh",
  "Jestha",
  "Ashadh",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra",
];

export default function FeeDetails() {
  const { state } = useLocation();
  const studentId = state?.studentId;

  const [history, setHistory] = useState([]);
  const [month, setMonth] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  /* ---------------- FETCH FEE DATA ---------------- */
  const loadFees = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `http://localhost:5000/api/fees/student/${studentId}`,
      );
      const data = await res.json();
      setHistory(Array.isArray(data) ? data.reverse() : []);
    } catch {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (studentId) loadFees();
  }, [studentId]);

  /* ---------------- PAY FEE ---------------- */
  const payFee = async () => {
    if (!month || !amount) {
      alert("Month and amount required");
      return;
    }

    await fetch("http://localhost:5000/api/fees/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId,
        month,
        amount: Number(amount),
      }),
    });

    setMonth("");
    setAmount("");
    loadFees();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          💰 Fee Details
        </h1>

        <p className="mb-6 text-gray-600">
          Student ID: <span className="font-semibold">{studentId}</span>
        </p>

        {/* PAY FEE FORM */}
        <div className="bg-gray-50 p-5 rounded-xl mb-8">
          <h2 className="text-xl font-semibold mb-4">Pay Fee</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              className="border rounded-xl p-3"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option value="">Select Month</option>
              {MONTHS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Amount"
              className="border rounded-xl p-3"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button
              onClick={payFee}
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl"
            >
              Pay Fee
            </button>
          </div>
        </div>

        {/* FEE HISTORY */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3 text-left">#</th>
                  <th className="p-3 text-left">Month</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Paid Date</th>
                </tr>
              </thead>
              <tbody>
                {history.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-6 text-center text-gray-500">
                      No fee records found
                    </td>
                  </tr>
                ) : (
                  history.map((r, i) => (
                    <tr key={r._id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{i + 1}</td>
                      <td className="p-3">{r.month}</td>
                      <td className="p-3 text-green-700 font-semibold">
                        Rs. {r.amount}
                      </td>
                      <td className="p-3 text-sm">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
