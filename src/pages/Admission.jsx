import React, { useEffect, useState } from "react";

/* ================= CONSTANTS ================= */
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

/* ================= COMPONENT ================= */
export default function Admission() {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);

  const [form, setForm] = useState({
    class: "",
    section: "",
    fullName: "",
    dob: "",
    gender: "",
    guardianName: "",
    contact: "",
    address: "",
    nationality: "Nepali",
    previousSchool: "",
    bloodGroup: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  /* ================= FETCH CLASSES ================= */
  useEffect(() => {
    fetch("http://localhost:5000/api/classsubjects")
      .then((res) => res.json())
      .then((data) => {
        const classList = Array.isArray(data?.data)
          ? data.data.map((d) => d.className)
          : [];
        setClasses(classList);
      })
      .catch(() => setClasses([]));
  }, []);

  /* ================= FETCH SECTIONS ================= */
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

  useEffect(() => {
    fetchSections();
  }, []);

  /* ================= VALIDATION ================= */
  const validate = () => {
    const e = {};
    if (!form.class) e.class = "Class is required";
    if (!form.section) e.section = "Section is required";

    if (!form.fullName.trim()) e.fullName = "Student name is required";
    else if (!/^[A-Za-z\s']{3,}$/.test(form.fullName))
      e.fullName = "Only letters allowed (min 3 chars)";

    if (!form.dob) e.dob = "Date of birth is required";
    else if (new Date(form.dob) > new Date())
      e.dob = "DOB cannot be future date";

    if (!form.gender) e.gender = "Gender is required";

    if (!form.guardianName.trim()) e.guardianName = "Guardian required";

    if (!form.contact) e.contact = "Contact required";
    else if (!/^(97|98)\d{8}$/.test(form.contact)) e.contact = "Invalid number";

    if (!form.address.trim()) e.address = "Address required";

    return e;
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();

      setSuccess("✅ Admission submitted successfully!");
      setErrors({});

      // Reset form
      setForm({
        class: "",
        section: "",
        fullName: "",
        dob: "",
        gender: "",
        guardianName: "",
        contact: "",
        address: "",
        nationality: "Nepali",
        previousSchool: "",
        bloodGroup: "",
      });
    } catch {
      alert("❌ Server error");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-green-200 to-teal-400 p-6">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-teal-700">
          🎓 Student Admission
        </h2>

        {success && (
          <p className="text-green-600 text-center mb-4">{success}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* CLASS */}
          <div>
            <label className="block font-medium mb-1">Class *</label>
            <select
              value={form.class}
              onChange={(e) => setForm({ ...form, class: e.target.value })}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            >
              <option value="">Select Class</option>
              {classes.map((c, i) => (
                <option key={i} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.class && (
              <p className="text-red-500 text-sm mt-1">{errors.class}</p>
            )}
          </div>

          {/* SECTION */}
          <div>
            <label className="block font-medium mb-1">Section *</label>
            <select
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            >
              <option value="">Select Section</option>
              {sections.map((s) => (
                <option key={s._id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            {errors.section && (
              <p className="text-red-500 text-sm mt-1">{errors.section}</p>
            )}
          </div>

          {/* FULL NAME */}
          <div>
            <label className="block font-medium mb-1">Full Name *</label>
            <input
              placeholder="Full Name"
              value={form.fullName}
              onChange={(e) =>
                setForm({
                  ...form,
                  fullName: e.target.value.replace(/[^A-Za-z\s']/g, ""),
                })
              }
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* DOB */}
          <div>
            <label className="block font-medium mb-1">Date of Birth *</label>
            <input
              type="date"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
            {errors.dob && (
              <p className="text-red-500 text-sm mt-1">{errors.dob}</p>
            )}
          </div>

          {/* GENDER */}
          <div>
            <label className="block font-medium mb-1">Gender *</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
            )}
          </div>

          {/* GUARDIAN NAME */}
          <div>
            <label className="block font-medium mb-1">Guardian Name *</label>
            <input
              placeholder="Guardian Name"
              value={form.guardianName}
              onChange={(e) =>
                setForm({ ...form, guardianName: e.target.value })
              }
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
            {errors.guardianName && (
              <p className="text-red-500 text-sm mt-1">{errors.guardianName}</p>
            )}
          </div>

          {/* CONTACT */}
          <div>
            <label className="block font-medium mb-1">Contact *</label>
            <input
              placeholder="Contact"
              maxLength={10}
              value={form.contact}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: e.target.value.replace(/\D/g, ""),
                })
              }
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
            {errors.contact && (
              <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
            )}
          </div>

          {/* ADDRESS */}
          <div>
            <label className="block font-medium mb-1">Address *</label>
            <input
              placeholder="Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>

          {/* BLOOD GROUP */}
          <div>
            <label className="block font-medium mb-1">Blood Group</label>
            <select
              value={form.bloodGroup}
              onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
            >
              <option value="">Select Blood Group</option>
              {BLOOD_GROUPS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
          >
            Submit Admission
          </button>
        </form>
      </div>
    </div>
  );
}
