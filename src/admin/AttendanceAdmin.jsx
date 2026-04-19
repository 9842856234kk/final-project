import React, { useState, useEffect } from "react";

export default function AttendanceTeacher() {
  const [cls, setCls] = useState("");
  const [section, setSection] = useState("");
  const [date, setDate] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);

  /* ===== FETCH CLASSES FROM DB ===== */
  useEffect(() => {
    fetch("http://localhost:5000/api/classsubjects")
      .then((res) => res.json())
      .then((data) => {
        const classesArray = data.data
          ? data.data
          : Array.isArray(data)
            ? data
            : [];
        setClasses(classesArray);
      })
      .catch(() => setClasses([]));
  }, []);

  /* ================= FETCH SECTIONS ================= */
  useEffect(() => {
    const fetchSections = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/sections");
        const data = await res.json();
        const sectionData = Array.isArray(data?.data) ? data.data : [];

        // Remove duplicates
        const uniqueSections = Array.from(
          new Map(sectionData.map((s) => [s.name, s])).values(),
        );

        setSections(uniqueSections);
      } catch (err) {
        console.error("❌ Failed to fetch sections:", err);
        setSections([]);
      }
    };

    fetchSections();
  }, []);
  /* ===== LOAD ATTENDANCE RECORDS ===== */
  const loadRecords = async () => {
    if (!cls || !section || !date) return;

    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/attendance?class=${cls}&section=${section}&date=${date}`,
      );
      const data = await res.json();
      if (data.success) setRecords(data.data || []);
      else setRecords([]);
    } catch {
      setRecords([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRecords();
  }, [cls, section, date]);

  /* ===== TOGGLE STATUS ===== */
  const toggleStatus = (studentId) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.studentId === studentId
          ? { ...r, status: r.status === "present" ? "absent" : "present" }
          : r,
      ),
    );
  };

  /* ===== SAVE CHANGES ===== */
  const saveChanges = async () => {
    if (!cls || !section || !date) return alert("Select Class, Section & Date");

    try {
      const res = await fetch(
        "http://localhost:5000/api/attendance/save-bulk",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ class: cls, section, date, records }),
        },
      );

      const result = await res.json();
      if (result.success) alert("Attendance Updated ✅");
      else alert(result.message);
    } catch {
      alert("Server error");
    }
  };

  /* ===== DELETE RECORD ===== */
  const deleteRecord = async (studentId) => {
    if (!window.confirm("Delete this record?")) return;

    try {
      const res = await fetch("http://localhost:5000/api/attendance/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, date }),
      });

      const result = await res.json();
      if (result.success) {
        alert("Deleted ✅");
        setRecords(records.filter((r) => r.studentId !== studentId));
      } else alert(result.message);
    } catch {
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold text-center mb-6">
          🧑‍🏫 Teacher Attendance Panel
        </h1>

        {/* FILTERS */}
        <div className="flex gap-4 mb-6">
          <select
            value={cls}
            onChange={(e) => setCls(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c._id} value={c.className}>
                {c.className}
              </option>
            ))}
          </select>

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">Select Section</option>
            {sections.map((s) => (
              <option key={s._id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>

        {loading && <p className="text-center">Loading attendance...</p>}

        {/* ATTENDANCE TABLE */}
        {records.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">#</th>
                  <th className="border p-2">Student Name</th>
                  <th className="border p-2">Status</th>
                  <th className="border p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={r.studentId}>
                    <td className="border p-2 text-center">{i + 1}</td>
                    <td className="border p-2">{r.fullName}</td>
                    <td className="border p-2 text-center">
                      <button
                        onClick={() => toggleStatus(r.studentId)}
                        className={`px-4 py-1 rounded text-white ${
                          r.status === "present" ? "bg-green-600" : "bg-red-600"
                        }`}
                      >
                        {r.status.toUpperCase()}
                      </button>
                    </td>
                    <td className="border p-2 text-center">
                      <button
                        onClick={() => deleteRecord(r.studentId)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              onClick={saveChanges}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
            >
              Save Changes
            </button>
          </div>
        )}

        {!loading && cls && section && records.length === 0 && (
          <p className="text-center text-red-600 mt-4">
            No attendance records found.
          </p>
        )}
      </div>
    </div>
  );
}
