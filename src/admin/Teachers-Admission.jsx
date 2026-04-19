import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaSave, FaUserTie } from "react-icons/fa";

export default function TeachersAdmissionDynamic() {
  const [teachers, setTeachers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [subjectsByClass, setSubjectsByClass] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    class: "",
    section: "",
    subject: "",
    address: "",
  });

  const fetchTeachers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/teachers");
      const json = await res.json();
      setTeachers(Array.isArray(json) ? json : json.data || []);
    } catch (err) {
      console.error("Failed to load teachers:", err);
      setTeachers([]);
    }
  };

  const fetchClassesSubjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/classsubjects");
      const data = await res.json();
      const classData = data?.data || [];
      const rawClasses = classData.map((c) => c.className);
      const fixedOrder = ["Nursery", "LKG", "UKG"];
      const sortedClasses = [
        ...fixedOrder.filter((c) => rawClasses.includes(c)),
        ...rawClasses
          .filter((c) => !fixedOrder.includes(c))
          .sort((a, b) => Number(a) - Number(b)),
      ];
      setClasses(sortedClasses);

      const subjectsMap = {};
      classData.forEach((c) => {
        subjectsMap[c.className] = Array.isArray(c.subjects) ? c.subjects : [];
      });
      setSubjectsByClass(subjectsMap);
    } catch (err) {
      console.error("❌ Failed to fetch classes/subjects:", err);
    }
  };

  const fetchSections = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/sections");
      const data = await res.json();
      // Remove duplicates
      const uniqueSections = Array.from(
        new Set(data?.data?.map((s) => s.name)),
      );
      setSections(uniqueSections);
    } catch (err) {
      console.error("❌ Failed to fetch sections:", err);
      setSections([]);
    }
  };

  useEffect(() => {
    fetchTeachers();
    fetchClassesSubjects();
    fetchSections();
  }, []);

  const validate = () => {
    const errors = {};
    if (!/^[A-Za-z\s]{3,}$/.test(form.fullName))
      errors.fullName = "Enter valid full name";
    if (!/^9[78]\d{8}$/.test(form.phone))
      errors.phone = "Phone must start with 97 or 98 and be 10 digits";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      errors.email = "Invalid email format";
    if (!form.class) errors.class = "Class required";
    if (!form.subject) errors.subject = "Subject required";
    if (!form.section) errors.section = "Section required";
    if (!form.address || form.address.length < 5)
      errors.address = "Address too short";

    if (Object.keys(errors).length > 0) {
      alert(Object.values(errors).join("\n"));
      return false;
    }
    return true;
  };

  const saveTeacher = async () => {
    if (!validate()) return;
    const url = editId
      ? `http://localhost:5000/api/teachers/${editId}`
      : "http://localhost:5000/api/teachers";
    const method = editId ? "PUT" : "POST";
    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      resetForm();
      fetchTeachers();
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  const editTeacher = (t) => {
    setForm(t);
    setEditId(t._id);
  };

  const deleteTeacher = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;
    try {
      await fetch(`http://localhost:5000/api/teachers/${id}`, {
        method: "DELETE",
      });
      fetchTeachers();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      phone: "",
      email: "",
      class: "",
      section: "",
      subject: "",
      address: "",
    });
    setEditId(null);
  };

  const addOption = async (type) => {
    const value = prompt(`Enter new ${type}:`);
    if (!value) return;

    try {
      if (type === "Class" && !classes.includes(value)) {
        await fetch("http://localhost:5000/api/class-subject/add-class", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ className: value }),
        });
        fetchClassesSubjects();
      } else if (type === "Section" && !sections.includes(value)) {
        await fetch("http://localhost:5000/api/sections", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: value }),
        });
        fetchSections();
      } else if (type === "Subject") {
        if (!form.class) return alert("Select a class first!");
        await fetch("http://localhost:5000/api/class-subject/add-subject", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ className: form.class, subject: value }),
        });
        setSubjectsByClass((prev) => ({
          ...prev,
          [form.class]: [...(prev[form.class] || []), value],
        }));
      }
    } catch (err) {
      console.error(`Failed to add ${type}:`, err);
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#e3f2fd",
      padding: 20,
      fontFamily: "Poppins, sans-serif",
    },
    container: {
      background: "#fff",
      padding: 25,
      borderRadius: 15,
      maxWidth: 1000,
      margin: "0 auto",
      boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
    },
    title: {
      textAlign: "center",
      fontSize: 34,
      marginBottom: 30,
      color: "#1976d2",
      fontWeight: 700,
    },
    input: {
      width: "100%",
      padding: 12,
      marginBottom: 15,
      borderRadius: 12,
      border: "1px solid #ccc",
      outline: "none",
      fontSize: 16,
      transition: "0.2s",
    },
    select: {
      width: "100%",
      padding: 12,
      marginBottom: 15,
      borderRadius: 12,
      border: "1px solid #ccc",
      outline: "none",
      fontSize: 16,
    },
    textarea: {
      width: "100%",
      padding: 12,
      borderRadius: 12,
      border: "1px solid #ccc",
      marginBottom: 15,
      fontSize: 16,
      resize: "vertical",
    },
    button: {
      padding: "10px 20px",
      border: "none",
      borderRadius: 12,
      cursor: "pointer",
      fontWeight: 600,
      fontSize: 15,
      transition: "0.2s",
      display: "flex",
      alignItems: "center",
      gap: 5,
    },
    addButton: {
      background: "linear-gradient(45deg,#1976d2,#64b5f6)",
      color: "#fff",
    },
    saveButton: {
      background: "linear-gradient(45deg,#43a047,#81c784)",
      color: "#fff",
    },
    editButton: { background: "#fbc02d", color: "#fff" },
    deleteButton: { background: "#e53935", color: "#fff" },
    tableWrapper: { overflowX: "auto" },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 16,
      minWidth: 800,
    },
    th: {
      padding: 14,
      background: "#1976d2",
      color: "#fff",
      textAlign: "center",
      position: "sticky",
      top: 0,
      zIndex: 1,
    },
    td: { padding: 12, borderBottom: "1px solid #ccc", textAlign: "center" },
    rowHover: {
      transition: "0.2s",
      cursor: "pointer",
      backgroundColor: "#fff",
    },
    rowHoverHover: { backgroundColor: "#e3f2fd" },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>
          <FaUserTie /> Teachers Admission
        </h1>

        {/* FORM */}
        <input
          placeholder="Full Name"
          style={styles.input}
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          placeholder="Phone (97XXXXXXXX)"
          style={styles.input}
          value={form.phone}
          maxLength={10}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value.replace(/\D/g, "").slice(0, 10),
            })
          }
        />
        <input
          placeholder="Email (Optional)"
          style={styles.input}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        {/* DEDUPLICATED SELECT + ADD BUTTON */}
        {["Class", "Subject", "Section"].map((type) => (
          <div
            key={type}
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 15,
            }}
          >
            <select
              style={{ ...styles.select, flex: 1 }}
              value={form[type.toLowerCase()]}
              disabled={type === "Subject" && !form.class}
              onChange={(e) =>
                setForm({
                  ...form,
                  [type.toLowerCase()]: e.target.value,
                  ...(type === "Class" ? { subject: "" } : {}),
                })
              }
            >
              <option value={`Select ${type}`}>Select {type}</option>
              {(type === "Class"
                ? classes
                : type === "Subject"
                  ? subjectsByClass[form.class] || []
                  : sections
              ).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
            <button
              style={{ ...styles.button, ...styles.addButton }}
              onClick={() => addOption(type)}
            >
              <FaPlus /> {type}
            </button>
          </div>
        ))}

        <textarea
          placeholder="Address"
          style={styles.textarea}
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <button
          style={{ ...styles.button, ...styles.saveButton }}
          onClick={saveTeacher}
        >
          {editId ? <FaSave /> : <FaPlus />}{" "}
          {editId ? "Update Teacher" : "Add Teacher"}
        </button>

        {/* TABLE */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Class</th>
                <th style={styles.th}>Section</th>
                <th style={styles.th}>Subject</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {teachers.length === 0 ? (
                <tr>
                  <td colSpan="7" style={styles.td}>
                    No teachers found
                  </td>
                </tr>
              ) : (
                teachers.map((t, i) => (
                  <tr
                    key={t._id}
                    style={styles.rowHover}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#e3f2fd")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "#fff")
                    }
                  >
                    <td style={styles.td}>{i + 1}</td>
                    <td style={styles.td}>{t.fullName}</td>
                    <td style={styles.td}>{t.class}</td>
                    <td style={styles.td}>{t.section}</td>
                    <td style={styles.td}>{t.subject}</td>
                    <td style={styles.td}>{t.phone}</td>
                    <td style={styles.td}>
                      <button
                        style={{
                          ...styles.button,
                          ...styles.editButton,
                          marginRight: 5,
                        }}
                        onClick={() => editTeacher(t)}
                      >
                        <FaEdit />
                      </button>
                      <button
                        style={{ ...styles.button, ...styles.deleteButton }}
                        onClick={() => deleteTeacher(t._id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
