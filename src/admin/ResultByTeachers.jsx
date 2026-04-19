import React, { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";

const DEFAULT_TH_FULL = 75;
const DEFAULT_PR_FULL = 25;

export default function ResultByTeacher() {
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [terms, setTerms] = useState([]);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    teacherId: "",
    teacherName: "",
    class: "",
    section: "",
    subject: "",
    term: "",
  });

  // ================= FETCH TEACHERS & TERMS =================
  useEffect(() => {
    fetch("http://localhost:5000/api/teachers")
      .then((r) => r.json())
      .then((data) => {
        const unique = [];
        const seen = new Set();

        data.forEach((t) => {
          const classes = (t.class || "").split(",");
          const sections = (t.section || "").split(",");
          const subjects = Array.isArray(t.subjects)
            ? t.subjects
            : (t.subject || "").split(",");

          classes.forEach((c) =>
            sections.forEach((s) =>
              subjects.forEach((sub) => {
                const key = `${t._id}-${c}-${s}-${sub}`;
                if (!seen.has(key)) {
                  unique.push({
                    id: key,
                    teacherId: t._id,
                    teacherName: t.fullName,
                    class: c.trim(),
                    section: s.trim(),
                    subject: sub.trim(),
                  });
                  seen.add(key);
                }
              }),
            ),
          );
        });

        setTeachers(unique);
      });

    fetch("http://localhost:5000/api/terms")
      .then((r) => r.json())
      .then((d) => setTerms(d.data || []));
  }, []);

  // ================= SELECT TEACHER =================
  const handleTeacherSelect = (key) => {
    const t = teachers.find((x) => x.id === key);
    if (!t) return;

    setForm({
      teacherId: t.teacherId,
      teacherName: t.teacherName,
      class: t.class,
      section: t.section,
      subject: t.subject,
      term: "",
    });

    setStudents([]);
    setMarks({});
  };

  // ================= FETCH STUDENTS =================
  useEffect(() => {
    if (!form.class || !form.section) return;

    fetch(
      `http://localhost:5000/api/admission?class=${form.class}&section=${form.section}`,
    )
      .then((r) => r.json())
      .then((data) => {
        const uniqueStudents = [];
        const seen = new Set();

        data.forEach((s) => {
          if (!seen.has(s._id)) {
            uniqueStudents.push(s);
            seen.add(s._id);
          }
        });

        setStudents(uniqueStudents);

        const init = {};
        uniqueStudents.forEach((s) => {
          init[s._id] = {
            thFull: DEFAULT_TH_FULL,
            thPass: Math.round(DEFAULT_TH_FULL * 0.4),
            thObtained: "",
            prFull: DEFAULT_PR_FULL,
            prPass: Math.round(DEFAULT_PR_FULL * 0.4),
            prObtained: "",
            customPass: false,
          };
        });

        setMarks(init);
      })
      .catch(console.error);
  }, [form.class, form.section]);

  // ================= UPDATE MARKS =================
  const updateMarks = (id, field, value) => {
    if (value === "") value = 0;
    if (isNaN(value)) return;

    const num = Math.max(Number(value), 0);

    setMarks((prev) => {
      const updated = { ...prev[id] };
      updated[field] = num;

      if (field === "thFull" && !updated.customPass)
        updated.thPass = Math.round(num * 0.4);
      if (field === "prFull" && !updated.customPass)
        updated.prPass = Math.round(num * 0.4);
      if (field === "thPass" || field === "prPass") updated.customPass = true;

      if (updated.thObtained > updated.thFull)
        updated.thObtained = updated.thFull;
      if (updated.prObtained > updated.prFull)
        updated.prObtained = updated.prFull;

      return { ...prev, [id]: updated };
    });
  };

  // ================= GRADE =================
  const getGrade = (p) => {
    if (p >= 90) return "A+";
    if (p >= 80) return "A";
    if (p >= 70) return "B+";
    if (p >= 60) return "B";
    if (p >= 50) return "C+";
    if (p >= 40) return "C";
    return "F";
  };

  // ================= SAVE RESULTS =================
  const saveResults = async () => {
    if (!form.teacherId || !form.term) {
      alert("Please select teacher and term");
      return;
    }

    if (students.length === 0) {
      alert("No students found");
      return;
    }

    try {
      const seenStudents = new Set();

      const resultData = students.map((s) => {
        const m = marks[s._id];

        if (seenStudents.has(s._id))
          throw new Error("Duplicate student detected");
        seenStudents.add(s._id);

        if (m.thObtained === "" || m.prObtained === "")
          throw new Error(`Enter marks for ${s.fullName}`);

        const total = Number(m.thObtained) + Number(m.prObtained);
        const full = Number(m.thFull) + Number(m.prFull);
        const percentage = (total / full) * 100;

        return {
          studentId: s._id,
          studentName: s.fullName,
          class: form.class,
          section: form.section,
          subject: form.subject,
          term: form.term,
          teacherId: form.teacherId,
          teacherName: form.teacherName,
          theoryMarks: m.thObtained,
          practicalMarks: m.prObtained,
          theoryFull: m.thFull,
          theoryPass: m.thPass,
          practicalFull: m.prFull,
          practicalPass: m.prPass,
          total,
          percentage: percentage.toFixed(2),
          grade: getGrade(percentage),
        };
      });

      setSaving(true);

      const res = await fetch("http://localhost:5000/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resultData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Save failed");

      alert("✅ Results saved successfully");
      window.location.reload();
    } catch (err) {
      alert(`❌ ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-3xl p-8">
        <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">
          🎓 Result Entry System
        </h2>

        {/* FORM */}
        <div className="grid md:grid-cols-5 gap-4 mb-6 items-center">
          <select
            className="input-field"
            onChange={(e) => handleTeacherSelect(e.target.value)}
          >
            <option value="">Select Teacher</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.teacherName} | Class: {t.class} | Sec: {t.section} |{" "}
                {t.subject}
              </option>
            ))}
          </select>

          <input className="input-field" value={form.class} disabled />
          <input className="input-field" value={form.section} disabled />
          <input className="input-field" value={form.subject} disabled />

          <select
            className="input-field"
            value={form.term}
            onChange={(e) => setForm({ ...form, term: e.target.value })}
          >
            <option value="">Select Term</option>
            {terms.map((t) => (
              <option key={t._id} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* TABLE */}
        <div className="overflow-auto border rounded-2xl shadow-lg">
          <table className="w-full text-center">
            <thead className="bg-indigo-600 text-white">
              <tr>
                {[
                  "Name",
                  "Th Full",
                  "Th Pass",
                  "Th Obt",
                  "Pr Full",
                  "Pr Pass",
                  "Pr Obt",
                  "Total",
                  "%",
                  "Grade",
                ].map((h) => (
                  <th key={h} className="py-2 px-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {students.map((s) => {
                const m = marks[s._id] || {};
                const total = (m.thObtained || 0) + (m.prObtained || 0);
                const full = (m.thFull || 1) + (m.prFull || 1);
                const perc = (total / full) * 100;

                return (
                  <tr key={s._id}>
                    <td>{s.fullName}</td>

                    {[
                      "thFull",
                      "thPass",
                      "thObtained",
                      "prFull",
                      "prPass",
                      "prObtained",
                    ].map((field) => (
                      <td key={field}>
                        <input
                          className="mark-input"
                          value={m[field]}
                          onChange={(e) =>
                            updateMarks(s._id, field, e.target.value)
                          }
                        />
                      </td>
                    ))}

                    <td>{total}</td>
                    <td>{perc.toFixed(2)}%</td>
                    <td className="font-bold text-indigo-600">
                      {getGrade(perc)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <button
          onClick={saveResults}
          className="mt-6 bg-indigo-600 text-white px-8 py-3 rounded-xl flex gap-2"
        >
          <FaSave /> {saving ? "Saving..." : "Save Results"}
        </button>
      </div>

      <style jsx>{`
        .input-field {
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
        .mark-input {
          width: 60px;
          text-align: center;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
}
