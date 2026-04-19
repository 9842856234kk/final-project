import React, { useState, useEffect } from "react";
import {
  ClipboardList,
  CheckCircle,
  XCircle,
  Loader2,
  Book,
  Trash,
  Pencil,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/homework";
const CLASS_API = "http://localhost:5000/api/classsubjects";

export default function HomeworkAdmin() {
  const [form, setForm] = useState({
    className: "",
    title: "",
    description: "",
    date: "",
  });

  const [classes, setClasses] = useState([]);
  const [homeworkList, setHomeworkList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  /* ================= FETCH HOMEWORK ================= */
  useEffect(() => {
    fetchHomework();
    fetchClasses();
  }, []);

  const fetchHomework = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      if (Array.isArray(data)) setHomeworkList(data);
      else if (Array.isArray(data.data)) setHomeworkList(data.data);
      else if (Array.isArray(data.homeworks)) setHomeworkList(data.homeworks);
      else setHomeworkList([]);
    } catch {
      setHomeworkList([]);
      setErrorMsg("Failed to load homework");
    }
  };

  /* ================= FETCH CLASSES FROM MONGO ================= */
  const fetchClasses = async () => {
    try {
      const res = await fetch(CLASS_API);
      const json = await res.json();
      const raw = (json.data || []).map((c) => c.className);

      const fixed = ["Nursery", "LKG", "UKG"];

      const sorted = [
        ...fixed.filter((c) => raw.includes(c)),
        ...raw
          .filter((c) => !fixed.includes(c))
          .sort((a, b) =>
            !isNaN(a) && !isNaN(b) ? Number(a) - Number(b) : a.localeCompare(b),
          ),
      ];

      setClasses(sorted);
    } catch (err) {
      console.error("Class fetch error", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!Object.values(form).every(Boolean)) {
      setErrorMsg("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setSuccessMsg(editingId ? "Homework updated!" : "Homework added!");
      setForm({ className: "", title: "", description: "", date: "" });
      setEditingId(null);
      fetchHomework();
    } catch (err) {
      setErrorMsg(err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (item) => {
    setForm({
      className: item.className,
      title: item.title,
      description: item.description,
      date: item.date?.split("T")[0],
    });
    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete homework?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchHomework();
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      {/* FORM */}
      <div className="bg-white max-w-lg mx-auto p-8 rounded-2xl shadow mb-10">
        <h1 className="text-2xl font-bold flex gap-2 mb-6">
          <ClipboardList /> Homework Management
        </h1>

        {successMsg && (
          <p className="flex gap-2 text-green-600 mb-3">
            <CheckCircle /> {successMsg}
          </p>
        )}
        {errorMsg && (
          <p className="flex gap-2 text-red-600 mb-3">
            <XCircle /> {errorMsg}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* ✅ CLASS SELECT */}
          <select
            name="className"
            value={form.className}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            name="title"
            placeholder="Homework Title"
            value={form.title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg h-28"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg flex justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Book /> {editingId ? "Update Homework" : "Add Homework"}
              </>
            )}
          </button>
        </form>
      </div>

      {/* LIST */}
      <div className="max-w-2xl mx-auto space-y-4">
        {homeworkList.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p>{item.description}</p>
            <p className="text-sm text-gray-600">
              Class: {item.className} |{" "}
              {new Date(item.date).toLocaleDateString()}
            </p>

            <div className="flex gap-3 mt-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded flex gap-1"
              >
                <Pencil size={16} /> Edit
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="bg-red-600 text-white px-3 py-1 rounded flex gap-1"
              >
                <Trash size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
