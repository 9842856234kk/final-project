import React, { useEffect, useState } from "react";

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

export default function FeeAdmin() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // EDIT STATE
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    studentId: "",
    month: "",
    totalFee: "",
    paid: "",
  });

  /* ================= FETCH ================= */
  const loadHistory = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/fees/all");
      const data = await res.json();

      setHistory(Array.isArray(data) ? data.reverse() : []);
    } catch (err) {
      console.error(err);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  /* ================= CALCULATION ================= */
  const calculateDue = (total, paid) => {
    const t = Number(total || 0);
    const p = Number(paid || 0);
    return t - p < 0 ? 0 : t - p;
  };

  /* ================= EDIT ================= */
  const openEdit = (r) => {
    setEditingId(r._id);

    setEditData({
      studentId: r.studentId || "",
      month: r.month || "",
      totalFee: r.totalFee ?? r.total ?? "",
      paid: r.paid ?? r.amount ?? "",
    });
  };

  const saveEdit = async () => {
    const totalFee = Number(editData.totalFee);
    const paid = Number(editData.paid);
    const due = calculateDue(totalFee, paid);

    if (!editData.studentId || !editData.month || totalFee <= 0 || paid < 0) {
      return alert("All fields required with valid amount");
    }

    await fetch(`http://localhost:5000/api/fees/update/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: editData.studentId,
        month: editData.month,
        totalFee,
        paid,
        due,
      }),
    });

    setEditingId(null);
    loadHistory();
  };

  /* ================= DELETE ================= */
  const deleteFee = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await fetch(`http://localhost:5000/api/fees/delete/${id}`, {
      method: "DELETE",
    });

    loadHistory();
  };

  /* ================= TOTAL SUMMARY ================= */
  const totalCollection = history.reduce(
    (sum, r) => sum + Number(r.paid ?? r.amount ?? 0),
    0,
  );

  const totalDue = history.reduce(
    (sum, r) =>
      sum + calculateDue(r.totalFee ?? r.total ?? 0, r.paid ?? r.amount ?? 0),
    0,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-purple-200 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-6">
        {/* HEADER */}
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          💰 Fee Management Dashboard
        </h1>

        {/* SUMMARY CARDS */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-100 p-5 rounded-2xl text-center shadow">
            <p className="text-sm text-gray-600">Total Collection</p>
            <h2 className="text-2xl font-bold text-green-700">
              Rs. {totalCollection}
            </h2>
          </div>

          <div className="bg-red-100 p-5 rounded-2xl text-center shadow">
            <p className="text-sm text-gray-600">Total Due</p>
            <h2 className="text-2xl font-bold text-red-600">Rs. {totalDue}</h2>
          </div>

          <div className="bg-indigo-100 p-5 rounded-2xl text-center shadow">
            <p className="text-sm text-gray-600">Total Records</p>
            <h2 className="text-2xl font-bold text-indigo-700">
              {history.length}
            </h2>
          </div>
        </div>

        {/* TABLE */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="overflow-auto rounded-xl border">
            <table className="w-full text-sm text-center">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th>#</th>
                  <th>Student ID</th>
                  <th>Month</th>
                  <th>Total Fee</th>
                  <th>Paid</th>
                  <th>Due</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {history.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-6">
                      No Data Found
                    </td>
                  </tr>
                ) : (
                  history.map((r, i) => {
                    const total = Number(r.totalFee ?? r.total ?? 0);
                    const paid = Number(r.paid ?? r.amount ?? 0);
                    const due = calculateDue(total, paid);

                    return (
                      <tr key={r._id} className="border-b hover:bg-gray-50">
                        <td>{i + 1}</td>
                        <td>{r.studentId}</td>
                        <td>{r.month}</td>

                        <td className="text-blue-700 font-semibold">
                          Rs. {total}
                        </td>

                        <td className="text-green-600">Rs. {paid}</td>

                        <td className="text-red-600 font-semibold">
                          Rs. {due}
                        </td>

                        <td className="text-xs">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </td>

                        <td className="flex gap-2 justify-center">
                          <button
                            onClick={() => openEdit(r)}
                            className="bg-blue-500 text-white px-2 py-1 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteFee(r._id)}
                            className="bg-red-500 text-white px-2 py-1 rounded"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {editingId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
            <h2 className="text-xl font-bold mb-4">Edit Fee</h2>

            <input
              className="w-full border p-2 mb-3 rounded"
              value={editData.studentId}
              onChange={(e) =>
                setEditData({ ...editData, studentId: e.target.value })
              }
              placeholder="Student ID"
            />

            <select
              className="w-full border p-2 mb-3 rounded"
              value={editData.month}
              onChange={(e) =>
                setEditData({ ...editData, month: e.target.value })
              }
            >
              {MONTHS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>

            <input
              type="number"
              className="w-full border p-2 mb-3 rounded"
              value={editData.totalFee}
              onChange={(e) =>
                setEditData({ ...editData, totalFee: e.target.value })
              }
              placeholder="Total Fee"
            />

            <input
              type="number"
              className="w-full border p-2 mb-3 rounded"
              value={editData.paid}
              onChange={(e) =>
                setEditData({ ...editData, paid: e.target.value })
              }
              placeholder="Paid Amount"
            />

            {/* LIVE DUE */}
            <div className="text-center text-red-600 font-bold mb-3">
              Due: Rs. {calculateDue(editData.totalFee, editData.paid)}
            </div>

            <div className="flex gap-3">
              <button
                onClick={saveEdit}
                className="flex-1 bg-green-600 text-white p-2 rounded"
              >
                Save
              </button>

              <button
                onClick={() => setEditingId(null)}
                className="flex-1 bg-gray-400 text-white p-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
