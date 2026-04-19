import React, { useState, useEffect } from "react";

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

export default function StudentFeePanel() {
  const [studentId, setStudentId] = useState("");
  const [title, setTitle] = useState("");
  const [month, setMonth] = useState("");
  const [amount, setAmount] = useState("");
  const [totalFee, setTotalFee] = useState("");
  const [history, setHistory] = useState([]);
  const [paidAmount, setPaidAmount] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= FETCH HISTORY ================= */
  const loadHistory = async (sid) => {
    if (!sid) {
      setHistory([]);
      setPaidAmount(0);
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/fees/student/${sid}`);

      if (!res.ok) {
        throw new Error("Failed to fetch history");
      }

      const result = await res.json();

      if (!result.success) {
        setHistory([]);
        return;
      }

      setHistory(result.data);

      const totalPaid = result.data.reduce(
        (sum, r) => sum + Number(r.amount),
        0,
      );

      setPaidAmount(totalPaid);
    } catch (err) {
      setError(err.message);
      setHistory([]);
    }
  };

  /* ================= PAY FEE ================= */
  const handlePayFee = async () => {
    if (!studentId || !month || !amount) {
      setError("Student ID, Month and Amount are required");
      setSuccess("");
      return;
    }

    if (Number(amount) <= 0) {
      setError("Invalid amount");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost:5000/api/fees/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          title,
          month,
          amount: Number(amount),
        }),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Payment failed");
      }

      setTitle("");
      setMonth("");
      setAmount("");
      setSuccess("Fee Paid Successfully 🎉");

      loadHistory(studentId);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (studentId) loadHistory(studentId);
  }, [studentId]);

  const remaining =
    totalFee && paidAmount
      ? Number(totalFee) - paidAmount
      : totalFee
        ? Number(totalFee)
        : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 flex justify-center items-center p-6">
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-3xl p-8">
        {/* HEADER */}
        <h2 className="text-3xl font-bold text-indigo-700 mb-6">
          🎓 Student Fee Dashboard
        </h2>

        {/* STUDENT + TOTAL FEE */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="font-semibold">Student ID</label>
            <input
              className="w-full p-3 border rounded-xl mt-2"
              placeholder="Enter Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">Total Fee</label>
            <input
              type="number"
              className="w-full p-3 border rounded-xl mt-2"
              placeholder="Enter Total Fee"
              value={totalFee}
              onChange={(e) => setTotalFee(e.target.value)}
            />
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-green-100 p-4 rounded-2xl text-center">
            <p className="text-sm">Paid</p>
            <h3 className="text-xl font-bold text-green-700">
              Rs. {paidAmount}
            </h3>
          </div>

          <div className="bg-red-100 p-4 rounded-2xl text-center">
            <p className="text-sm">Remaining</p>
            <h3 className="text-xl font-bold text-red-700">
              Rs. {remaining >= 0 ? remaining : 0}
            </h3>
          </div>

          <div className="bg-indigo-100 p-4 rounded-2xl text-center">
            <p className="text-sm">Total</p>
            <h3 className="text-xl font-bold text-indigo-700">
              Rs. {totalFee || 0}
            </h3>
          </div>
        </div>

        {/* PAYMENT FORM */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <input
            className="p-3 border rounded-xl"
            placeholder="Fee Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="p-3 border rounded-xl"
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
            className="p-3 border rounded-xl"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <button
          onClick={handlePayFee}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-2xl font-semibold"
        >
          {loading ? "Processing..." : "💳 Pay Fee"}
        </button>

        {/* ALERTS */}
        {error && (
          <div className="mt-4 bg-red-100 text-red-600 p-3 rounded-xl">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-4 bg-green-100 text-green-600 p-3 rounded-xl">
            {success}
          </div>
        )}

        {/* HISTORY */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Payment History</h3>

          {history.length === 0 ? (
            <p className="text-gray-400">No payments found</p>
          ) : (
            <table className="w-full border">
              <thead className="bg-indigo-100">
                <tr>
                  <th className="p-3">Month</th>
                  <th className="p-3">Title</th>
                  <th className="p-3">Amount</th>
                </tr>
              </thead>
              <tbody>
                {history.map((r) => (
                  <tr key={r._id} className="border-t text-center">
                    <td className="p-3">{r.month}</td>
                    <td className="p-3">{r.title}</td>
                    <td className="p-3 font-semibold text-indigo-600">
                      Rs. {r.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
