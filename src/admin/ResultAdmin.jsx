import React, { useEffect, useState } from "react";
import { FaSave, FaEdit, FaTrash } from "react-icons/fa";

/* ===== CONSTANTS ===== */
const CLASSES = [
  "Nursery",
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, i) => String(i + 1)),
];
const SECTIONS = ["A", "B", "C", "D"];
const TERMS = ["First Term", "Mid Term", "Final Term"];

export default function ResultAdminStepWise() {
  const [step, setStep] = useState(1);

  const [teachers, setTeachers] = useState([]);
  const [results, setResults] = useState([]);

  const [form, setForm] = useState({
    class: "",
    section: "",
    term: "",
    subject: "",
    teacherName: "",
    studentName: "",
    theory: "",
    practical: "",
    percentage: "",
    grade: "",
    result: "",
  });

  /* ===== LOAD DATA ===== */
  useEffect(() => {
    fetch("http://localhost:5000/api/teachers")
      .then((r) => r.json())
      .then(setTeachers);

    loadResults();
  }, []);

  const loadResults = async () => {
    const res = await fetch("http://localhost:5000/api/result");
    setResults(await res.json());
  };

  /* ===== AUTO TEACHER ===== */
  useEffect(() => {
    if (!form.class || !form.section || !form.subject) return;

    const t = teachers.find(
      (t) =>
        t.class === form.class &&
        t.section === form.section &&
        t.subject === form.subject
    );

    setForm((f) => ({
      ...f,
      teacherName: t ? t.fullName : "",
    }));
  }, [form.class, form.section, form.subject, teachers]);

  /* ===== CALCULATE ===== */
  useEffect(() => {
    const th = Number(form.theory);
    const pr = Number(form.practical);
    if (!th && !pr) return;

    const total = th + pr;
    const percent = ((total / 100) * 100).toFixed(2);

    let grade = "F";
    let result = "Fail";
    if (percent >= 40) result = "Pass";
    if (percent >= 90) grade = "A+";
    else if (percent >= 80) grade = "A";
    else if (percent >= 70) grade = "B+";
    else if (percent >= 60) grade = "B";
    else if (percent >= 50) grade = "C";
    else if (percent >= 40) grade = "D";

    setForm((f) => ({
      ...f,
      percentage: percent,
      grade,
      result,
    }));
  }, [form.theory, form.practical]);

  /* ===== SAVE ===== */
  const saveResult = async () => {
    await fetch("http://localhost:5000/api/result", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("✅ Result Saved");
    setStep(1);
    setForm({
      class: "",
      section: "",
      term: "",
      subject: "",
      teacherName: "",
      studentName: "",
      theory: "",
      practical: "",
      percentage: "",
      grade: "",
      result: "",
    });
    loadResults();
  };

  /* ================= UI ================= */

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        📊 Result Admin (Step-Wise)
      </h1>

      {/* STEP INDICATOR */}
      <div className="flex gap-3 mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`px-4 py-1 rounded-full ${
              step >= s ? "bg-blue-600 text-white" : "bg-gray-300"
            }`}
          >
            Step {s}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="bg-white p-4 rounded shadow space-y-3">
          <select onChange={(e) => setForm({ ...form, class: e.target.value })}>
            <option value="">Class</option>
            {CLASSES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            onChange={(e) => setForm({ ...form, section: e.target.value })}
          >
            <option value="">Section</option>
            {SECTIONS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select onChange={(e) => setForm({ ...form, term: e.target.value })}>
            <option value="">Term</option>
            {TERMS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <button
            disabled={!form.class || !form.section || !form.term}
            onClick={() => setStep(2)}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Next →
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="bg-white p-4 rounded shadow space-y-3">
          <input
            placeholder="Subject"
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <input
            placeholder="Teacher Name"
            value={form.teacherName}
            disabled
            className="bg-gray-100"
          />

          <button
            onClick={() => setStep(3)}
            disabled={!form.subject}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Next →
          </button>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="bg-white p-4 rounded shadow space-y-3">
          <input
            placeholder="Student Name"
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
          />
          <input
            type="number"
            placeholder="Theory Marks"
            onChange={(e) => setForm({ ...form, theory: e.target.value })}
          />
          <input
            type="number"
            placeholder="Practical Marks"
            onChange={(e) => setForm({ ...form, practical: e.target.value })}
          />

          <button
            onClick={() => setStep(4)}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Review →
          </button>
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold mb-2">Review</h2>
          <pre className="bg-gray-100 p-3 rounded">
            {JSON.stringify(form, null, 2)}
          </pre>

          <button
            onClick={saveResult}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
          >
            <FaSave /> Save Result
          </button>
        </div>
      )}

      {/* ================= ALL RECORDS ================= */}
      <div className="mt-10 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-3">📋 All Results</h2>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th>Sec</th>
              <th>Sub</th>
              <th>Teacher</th>
              <th>%</th>
              <th>Grade</th>
              <th>Result</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {results.map((r) => (
              <tr key={r._id} className="text-center border-t">
                <td>{r.studentName}</td>
                <td>{r.class}</td>
                <td>{r.section}</td>
                <td>{r.subject}</td>
                <td>{r.teacherName}</td>
                <td>{r.percentage}</td>
                <td>{r.grade}</td>
                <td>{r.result}</td>
                <td className="flex gap-2 justify-center">
                  <button>
                    <FaEdit />
                  </button>
                  <button>
                    <FaTrash className="text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
