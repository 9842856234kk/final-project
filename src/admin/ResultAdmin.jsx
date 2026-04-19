import React, { useEffect, useState } from "react";
import { FaSave, FaTrash, FaPlus } from "react-icons/fa";

const MAX_THEORY = 75;
const MAX_PRACTICAL = 25;

export default function ResultAdmin() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [marks, setMarks] = useState({});
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [terms, setTerms] = useState([]);
  const [subjectsByClass, setSubjectsByClass] = useState({});

  const [form, setForm] = useState({
    class: "",
    section: "",
    subject: "",
    term: "",
    teacherId: "",
    teacherName: "",
  });

  // ================= FETCH CLASS =================
  useEffect(() => {
    fetch("http://localhost:5000/api/classsubjects")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data?.data) ? data.data : [];
        setClasses(list.map((c) => c.className));

        const map = {};
        list.forEach((c) => {
          map[c.className] = c.subjects || [];
        });
        setSubjectsByClass(map);
      })
      .catch(console.error);
  }, []);

  // ================= FETCH TERMS =================
  useEffect(() => {
    fetch("http://localhost:5000/api/terms")
      .then((res) => res.json())
      .then((data) => {
        const termData = Array.isArray(data?.data) ? data.data : [];
        setTerms(termData.map((t) => t.name));
      })
      .catch(console.error);
  }, []);

  // ================= FETCH SECTIONS =================
  useEffect(() => {
    if (!form.class) return setSections([]);

    fetch("http://localhost:5000/api/sections")
      .then((res) => res.json())
      .then((data) => {
        const secList = Array.isArray(data?.data)
          ? data.data.map((s) => s.name || s)
          : [];
        setSections([...new Set(secList)]);
      })
      .catch(console.error);
  }, [form.class]);

  // ================= FETCH STUDENTS =================
  useEffect(() => {
    if (!form.class || !form.section || !form.subject) {
      setStudents([]);
      setMarks({});
      return;
    }

    fetch(
      `http://localhost:5000/api/admission?class=${form.class}&section=${form.section}`,
    )
      .then((r) => r.json())
      .then((data) => {
        const filtered = Array.isArray(data) ? data : [];
        setStudents(filtered);

        const initialMarks = {};
        filtered.forEach(
          (s) => (initialMarks[s._id] = { theory: "", practical: "" }),
        );
        setMarks(initialMarks);
      })
      .catch(console.error);
  }, [form.class, form.section, form.subject]);

  // ================= FETCH TEACHERS =================
  useEffect(() => {
    if (!form.class || !form.section || !form.subject) {
      setTeachers([]);
      setForm((prev) => ({
        ...prev,
        teacherId: "",
        teacherName: "",
      }));
      return;
    }

    fetch(
      `http://localhost:5000/api/teachers?class=${form.class}&section=${form.section}&subject=${form.subject}`,
    )
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setTeachers(list);

        if (list.length === 1) {
          setForm((prev) => ({
            ...prev,
            teacherId: list[0]._id,
            teacherName: list[0].fullName,
          }));
        }
      })
      .catch(() => setTeachers([]));
  }, [form.class, form.section, form.subject]);

  // ================= SAVE RESULTS =================
  const saveAllResults = async () => {
    try {
      if (
        !form.class ||
        !form.section ||
        !form.subject ||
        !form.teacherId ||
        !form.term
      ) {
        return alert("All fields are required");
      }

      if (students.length === 0) return alert("No students available");

      const payload = students.map((s) => ({
        studentId: String(s._id),
        studentName: s.fullName?.trim() || "",
        class: form.class.trim(),
        section: form.section.trim(),
        subject: form.subject.trim(),
        term: form.term.trim(),
        theoryMarks: Number(marks[s._id]?.theory || 0),
        practicalMarks: Number(marks[s._id]?.practical || 0),
        teacherId: form.teacherId,
        teacherName: form.teacherName?.trim() || "",
      }));

      const response = await fetch("http://localhost:5000/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) return alert(`❌ ${data.message}`);

      alert(`✅ ${data.message}`);

      setForm({
        class: "",
        section: "",
        subject: "",
        term: "",
        teacherId: "",
        teacherName: "",
      });

      setStudents([]);
      setMarks({});
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  // ================= ADD STUDENT =================
  const addStudent = () => {
    const name = prompt("Enter student name:");
    if (!name || name.trim() === "") return alert("Name cannot be empty");

    const duplicate = students.find(
      (s) => s.fullName.toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) return alert("Student already exists");

    const id = Date.now().toString();
    setStudents([...students, { _id: id, fullName: name }]);
    setMarks({ ...marks, [id]: { theory: "", practical: "" } });
  };

  // ================= DELETE =================
  const deleteStudent = (id) => {
    if (!window.confirm("Delete student?")) return;

    setStudents(students.filter((s) => s._id !== id));

    const newMarks = { ...marks };
    delete newMarks[id];
    setMarks(newMarks);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-300 via-blue-300 to-cyan-400 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white/90 rounded-3xl shadow-2xl p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          🎓 Result Entry Panel
        </h1>

        {/* CLASS & SECTION */}
        <div className="grid grid-cols-2 gap-4">
          <SelectWithActions
            label="Class"
            value={form.class}
            onChange={(v) =>
              setForm({
                ...form,
                class: v,
                section: "",
                subject: "",
                teacherId: "",
                teacherName: "",
              })
            }
            options={classes}
            setOptions={setClasses}
          />

          <SelectWithActions
            label="Section"
            value={form.section}
            onChange={(v) =>
              setForm({
                ...form,
                section: v,
                subject: "",
                teacherId: "",
                teacherName: "",
              })
            }
            options={sections}
            setOptions={setSections}
            disabled={!form.class}
          />
        </div>

        {/* SUBJECT */}
        <SelectWithActions
          label="Subject"
          value={form.subject}
          onChange={(v) => setForm({ ...form, subject: v })}
          options={subjectsByClass[form.class] || []}
          setOptions={(newSubj) =>
            setSubjectsByClass({ ...subjectsByClass, [form.class]: newSubj })
          }
        />

        {/* TERM */}
        <SelectWithActions
          label="Term"
          value={form.term}
          onChange={(v) => setForm({ ...form, term: v })}
          options={terms}
          setOptions={() => {}}
        />

        {/* TEACHER */}
        <SelectWithActions
          label="Teacher"
          value={form.teacherId}
          onChange={(v) => {
            const t = teachers.find((x) => x._id === v);
            setForm({
              ...form,
              teacherId: v,
              teacherName: t?.fullName || "",
            });
          }}
          options={teachers.map((t) => ({
            label: t.fullName,
            value: t._id,
          }))}
          setOptions={setTeachers}
        />

        {/* TABLE */}
        {form.teacherId && (
          <div>
            <button
              onClick={addStudent}
              className="mb-2 bg-green-500 text-white px-4 py-2 rounded flex gap-1"
            >
              <FaPlus /> Add Student
            </button>

            <table className="w-full border text-center">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Theory</th>
                  <th>Practical</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((s, i) => (
                  <tr key={s._id}>
                    <td>{i + 1}</td>
                    <td>{s.fullName}</td>

                    <td>
                      <input
                        type="number"
                        max={MAX_THEORY}
                        value={marks[s._id]?.theory || ""}
                        onChange={(e) =>
                          setMarks({
                            ...marks,
                            [s._id]: {
                              ...marks[s._id],
                              theory: Math.min(
                                Number(e.target.value) || 0,
                                MAX_THEORY,
                              ),
                            },
                          })
                        }
                      />
                    </td>

                    <td>
                      <input
                        type="number"
                        max={MAX_PRACTICAL}
                        value={marks[s._id]?.practical || ""}
                        onChange={(e) =>
                          setMarks({
                            ...marks,
                            [s._id]: {
                              ...marks[s._id],
                              practical: Math.min(
                                Number(e.target.value) || 0,
                                MAX_PRACTICAL,
                              ),
                            },
                          })
                        }
                      />
                    </td>

                    <td>
                      <button onClick={() => deleteStudent(s._id)}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          onClick={saveAllResults}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          <FaSave /> Save Results
        </button>
      </div>
    </div>
  );
}

// ================= SELECT =================
const SelectWithActions = ({
  label,
  value,
  onChange,
  options,
  disabled,
}) => {
  const [localOptions, setLocalOptions] = useState(options || []);

  useEffect(() => {
    setLocalOptions(options || []);
  }, [options]);

  return (
    <div>
      <label className="block mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full p-2 border rounded"
      >
        <option value="">Select {label}</option>
        {localOptions.map((o) =>
          typeof o === "string" ? (
            <option key={o}>{o}</option>
          ) : (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ),
        )}
      </select>
    </div>
  );
};
