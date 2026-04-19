import React, { useState, useEffect } from "react";

export default function AttendanceStudent() {
  const [cls, setCls] = useState("");
  const [section, setSection] = useState("");
  const [date, setDate] = useState("");

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetch("http://localhost:5000/api/classsubjects")
      .then((res) => res.json())
      .then((data) => {
        const classList = Array.isArray(data?.data)
          ? data.data.map((c) => c.className)
          : [];
        setClasses(classList);
      })
      .catch(() => setClasses([]));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/api/sections")
      .then((res) => res.json())
      .then((data) => {
        setSections(Array.isArray(data?.data) ? data.data : []);
      })
      .catch(() => setSections([]));
  }, []);

  const filteredSections = sections.filter((s) => s.className === cls);

  useEffect(() => {
    if (!cls || !section) return;

    setLoading(true);

    fetch(
      `http://localhost:5000/api/attendance?class=${cls}&section=${section}&date=${date}`,
    )
      .then((res) => res.json())
      .then((data) => {
        const list = data?.data || [];
        setStudents(list);

        const formatted = {};
        list.forEach((s) => {
          formatted[s.studentId] = s.status || "absent";
        });

        setAttendance(formatted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [cls, section, date]);

  /* ================= TOGGLE ================= */
  const toggleStatus = (id) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: prev[id] === "present" ? "absent" : "present",
    }));
  };

  const presentCount = Object.values(attendance).filter(
    (s) => s === "present",
  ).length;

  const absentCount = students.length - presentCount;

  /* ================= SAVE ================= */
  const saveAttendance = async () => {
    if (!cls || !section || !date) {
      return alert("Select Class, Section & Date");
    }

    const records = students.map((s) => ({
      studentId: s.studentId,
      fullName: s.fullName,
      status: attendance[s.studentId] || "absent",
    }));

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

      if (result.success) alert("✅ Saved Successfully");
      else alert(result.message);
    } catch {
      alert("❌ Server Error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-blue-300 p-3 md:p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-4 md:p-6">
        {/* ================= TITLE ================= */}
        <h1 className="text-xl md:text-2xl font-bold text-center mb-4">
          📊 Smart Attendance System
        </h1>

        {/* ================= FILTERS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <select
            value={cls}
            onChange={(e) => {
              setCls(e.target.value);
              setSection("");
            }}
            className="border p-3 rounded w-full"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="border p-3 rounded w-full"
            disabled={!cls}
          >
            <option value="">Select Section</option>
            {filteredSections.map((s) => (
              <option key={s._id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-3 rounded w-full"
          />
        </div>

        {/* ================= COUNT ================= */}
        {students.length > 0 && (
          <div className="flex justify-between text-sm md:text-base mb-3">
            <span className="text-green-600 font-semibold">
              Present: {presentCount}
            </span>
            <span className="text-red-600 font-semibold">
              Absent: {absentCount}
            </span>
          </div>
        )}

        {/* ================= LOADING ================= */}
        {loading && <p className="text-center py-4">Loading...</p>}

        {/* ================= STUDENTS (CARD UI) ================= */}
        <div className="space-y-2">
          {students.map((s, i) => (
            <div
              key={s.studentId}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm"
            >
              <div className="text-sm md:text-base">
                <span className="font-semibold">{i + 1}. </span>
                {s.fullName}
              </div>

              <button
                onClick={() => toggleStatus(s.studentId)}
                className={`px-4 py-2 rounded text-white text-sm md:text-base ${
                  attendance[s.studentId] === "present"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              >
                {(attendance[s.studentId] || "absent").toUpperCase()}
              </button>
            </div>
          ))}
        </div>

        {/* ================= SAVE BUTTON (STICKY MOBILE FEEL) ================= */}
        {students.length > 0 && (
          <button
            onClick={saveAttendance}
            className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg font-semibold"
          >
            Save Attendance
          </button>
        )}

        {!loading && cls && section && students.length === 0 && (
          <p className="text-center text-red-600 mt-4">No students found</p>
        )}
      </div>
    </div>
  );
}
