import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";

const FULL_MARK = 100;
const PASS_MARK = 40;

const calculateResult = (theory = 0, practical = 0) => {
  const total = Number(theory) + Number(practical);
  const percentage = (total / FULL_MARK) * 100;

  let grade = "F";
  let status = "Fail";

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B+";
  else if (percentage >= 60) grade = "B";
  else if (percentage >= 50) grade = "C";
  else if (percentage >= 40) grade = "D";

  if (percentage >= PASS_MARK) status = "Pass";

  return { total, percentage, grade, status };
};

export default function ResultHistory() {
  const [results, setResults] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  // ================= FETCH RESULTS =================
  useEffect(() => {
    fetch("http://localhost:5000/api/results")
      .then((r) => r.json())
      .then(setResults)
      .catch(console.error);
  }, []);

  // ================= DELETE ONE =================
  const removeOne = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await fetch(`http://localhost:5000/api/results/${id}`, {
      method: "DELETE",
    });

    setResults((prev) => prev.filter((r) => r._id !== id));
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  // ================= SELECT TOGGLE =================
  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  // ================= SELECT ALL =================
  const selectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(results.map((r) => r._id));
    } else {
      setSelectedIds([]);
    }
  };

  // ================= DELETE SELECTED =================
  const deleteSelected = async () => {
    if (selectedIds.length === 0) return alert("No record selected");

    if (!window.confirm(`Delete ${selectedIds.length} records?`)) return;

    await fetch("http://localhost:5000/api/results/multiple-delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selectedIds }),
    });

    setResults((prev) => prev.filter((r) => !selectedIds.includes(r._id)));
    setSelectedIds([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
        🎓 Student Result History
      </h1>

      {/* DELETE SELECTED BUTTON */}
      <div className="max-w-7xl mx-auto mb-4 flex justify-end">
        <button
          onClick={deleteSelected}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex gap-2"
        >
          <FaTrash /> Delete Selected
        </button>
      </div>

      {/* TABLE */}
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3">
                <input
                  type="checkbox"
                  checked={
                    results.length > 0 && selectedIds.length === results.length
                  }
                  onChange={selectAll}
                />
              </th>

              <th>Student</th>
              <th>Class</th>
              <th>Section</th>
              <th>Term</th>
              <th>Theory</th>
              <th>Practical</th>
              <th>Total</th>
              <th>%</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Teacher</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {results.length === 0 ? (
              <tr>
                <td colSpan="13" className="text-center p-6">
                  No records found
                </td>
              </tr>
            ) : (
              results.map((r) => {
                const { total, percentage, grade, status } = calculateResult(
                  r.theoryMarks,
                  r.practicalMarks,
                );

                return (
                  <tr key={r._id} className="border-b hover:bg-indigo-50">
                    {/* CHECKBOX */}
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(r._id)}
                        onChange={() => toggleSelect(r._id)}
                      />
                    </td>

                    <td>{r.studentName}</td>
                    <td>{r.class}</td>
                    <td>{r.section}</td>
                    <td>{r.term}</td>
                    <td>{r.theoryMarks}</td>
                    <td>{r.practicalMarks}</td>

                    <td className="font-bold">{total}</td>
                    <td>{percentage.toFixed(2)}%</td>

                    <td>
                      <span className="px-2 py-1 bg-green-600 text-white rounded">
                        {grade}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded ${
                          status === "Pass"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    <td>{r.teacherName}</td>

                    <td>
                      <button
                        onClick={() => removeOne(r._id)}
                        className="text-red-600"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
