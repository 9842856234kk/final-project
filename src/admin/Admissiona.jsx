import React, { useEffect, useState } from "react";

/* ================= API ================= */
const API_ADMISSION = "http://localhost:5000/api/admission";
const API_CLASS = "http://localhost:5000/api/classsubjects";
const API_SECTION = "http://localhost:5000/api/sections";

export default function Admissiona() {
  const [admissions, setAdmissions] = useState([]);
  const [classes, setClasses] = useState([]); // ✅ from DB
  const [sections, setSections] = useState([]); // ✅ from DB

  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({});
  const [filter, setFilter] = useState({ class: "", section: "" });

  /* ================= FETCH CLASSES ================= */
  const fetchClasses = async () => {
    try {
      const res = await fetch(API_CLASS);
      const data = await res.json();
      const list = Array.isArray(data?.data)
        ? data.data.map((c) => c.className)
        : [];
      setClasses(list);
    } catch {
      setClasses([]);
    }
  };

  /* ================= FETCH SECTIONS ================= */
  const fetchSections = async () => {
    try {
      const res = await fetch(API_SECTION);
      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : [];
      setSections(list);
    } catch {
      setSections([]);
    }
  };

  /* ================= FETCH ADMISSION ================= */
  const fetchAdmissions = async () => {
    let url = API_ADMISSION;

    if (filter.class || filter.section) {
      url += `?class=${filter.class}&section=${filter.section}`;
    }

    const res = await fetch(url);
    const data = await res.json();
    setAdmissions(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetchAdmissions();
    fetchClasses();
    fetchSections();
  }, []);

  /* ================= FILTERED SECTIONS ================= */
  const filteredSections = sections.filter(
    (s) => s.className === filter.class || !filter.class,
  );

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await fetch(`${API_ADMISSION}/${id}`, { method: "DELETE" });
    fetchAdmissions();
  };

  /* ================= EDIT ================= */
  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({ ...item });
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async () => {
    await fetch(`${API_ADMISSION}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setEditId(null);
    fetchAdmissions();
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-300 via-blue-200 to-purple-300">
      <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-lg p-6 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          🎓 Admission Records Dashboard
        </h2>

        {/* 🔍 FILTER */}
        <div className="flex flex-wrap gap-3 mb-5 justify-between items-center">
          <div className="flex gap-3">
            {/* CLASS */}
            <select
              className="input"
              value={filter.class}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  class: e.target.value,
                  section: "",
                })
              }
            >
              <option value="">Class</option>
              {classes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            {/* SECTION */}
            <select
              className="input"
              value={filter.section}
              onChange={(e) =>
                setFilter({ ...filter, section: e.target.value })
              }
            >
              <option value="">Section</option>
              {filteredSections.map((s) => (
                <option key={s._id}>{s.name}</option>
              ))}
            </select>

            <button className="btn-primary" onClick={fetchAdmissions}>
              🔍 Apply Filter
            </button>
          </div>

          <div className="text-gray-600 font-semibold">
            Total: {admissions.length}
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-auto rounded-xl border shadow">
          <table className="w-full text-sm text-center">
            <thead className="bg-indigo-600 text-white sticky top-0">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Class</th>
                <th>Section</th>
                <th>DOB</th>
                <th>Gender</th>
                <th>Guardian</th>
                <th>Contact</th>
                <th>Address</th>
                <th>Nationality</th>
                <th>Blood</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {admissions.length === 0 ? (
                <tr>
                  <td colSpan="12" className="p-6 text-gray-500">
                    No records found
                  </td>
                </tr>
              ) : (
                admissions.map((a, index) => (
                  <tr key={a._id} className="hover:bg-indigo-50">
                    <td>{index + 1}</td>

                    <td>
                      {editId === a._id ? (
                        <input
                          className="table-input"
                          value={form.fullName || ""}
                          onChange={(e) =>
                            setForm({ ...form, fullName: e.target.value })
                          }
                        />
                      ) : (
                        <span className="font-semibold">{a.fullName}</span>
                      )}
                    </td>

                    {/* CLASS */}
                    <td>
                      {editId === a._id ? (
                        <select
                          className="table-input"
                          value={form.class || ""}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              class: e.target.value,
                              section: "",
                            })
                          }
                        >
                          {classes.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                      ) : (
                        a.class
                      )}
                    </td>

                    {/* SECTION */}
                    <td>
                      {editId === a._id ? (
                        <select
                          className="table-input"
                          value={form.section || ""}
                          onChange={(e) =>
                            setForm({ ...form, section: e.target.value })
                          }
                        >
                          {sections
                            .filter((s) => s.className === form.class)
                            .map((s) => (
                              <option key={s._id}>{s.name}</option>
                            ))}
                        </select>
                      ) : (
                        a.section
                      )}
                    </td>

                    <td>{new Date(a.dob).toLocaleDateString()}</td>

                    <td>{a.gender}</td>
                    <td>{a.guardianName}</td>
                    <td>{a.contact}</td>
                    <td>{a.address}</td>
                    <td>{a.nationality}</td>
                    <td>{a.bloodGroup}</td>

                    <td className="flex gap-2 justify-center">
                      {editId === a._id ? (
                        <>
                          <button
                            className="btn-success"
                            onClick={handleUpdate}
                          >
                            💾
                          </button>
                          <button
                            className="btn-danger"
                            onClick={() => setEditId(null)}
                          >
                            ❌
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn-edit"
                            onClick={() => handleEdit(a)}
                          >
                            ✏
                          </button>
                          <button
                            className="btn-danger"
                            onClick={() => handleDelete(a._id)}
                          >
                            🗑
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* STYLES */}
      <style jsx>{`
        .input {
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #ccc;
        }
        .table-input {
          padding: 5px;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
        .btn-primary {
          background: #4f46e5;
          color: white;
          padding: 10px;
          border-radius: 10px;
        }
        .btn-edit {
          background: #3b82f6;
          color: white;
          padding: 5px 8px;
          border-radius: 6px;
        }
        .btn-success {
          background: #22c55e;
          color: white;
          padding: 5px 8px;
          border-radius: 6px;
        }
        .btn-danger {
          background: #ef4444;
          color: white;
          padding: 5px 8px;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
}
