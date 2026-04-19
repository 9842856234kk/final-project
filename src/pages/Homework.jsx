import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const CLASS_API = "http://localhost:5000/api/classsubjects";

const Homework = () => {
  const [className, setClassName] = useState("");
  const [classes, setClasses] = useState([]);
  const [title, setTitle] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const titleRef = useRef(null);
  const navigate = useNavigate();

  /* ================= FETCH CLASSES FROM MONGO ================= */
  useEffect(() => {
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
              !isNaN(a) && !isNaN(b)
                ? Number(a) - Number(b)
                : a.localeCompare(b),
            ),
        ];

        setClasses(sorted);
      } catch (err) {
        console.error("Failed to load classes", err);
      }
    };

    fetchClasses();
  }, []);

  /* ================= VALIDATION ================= */
  const validate = () => {
    const newErrors = {};

    if (!className) {
      newErrors.className = "Class is required";
    }

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      newErrors.title = "Homework title is required";
    } else if (trimmedTitle.length < 2) {
      newErrors.title = "Title must be at least 2 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ================= SEARCH ================= */
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const url = `http://localhost:5000/api/homework/search?className=${encodeURIComponent(
        className,
      )}&title=${encodeURIComponent(title.trim())}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "No homework found");
      }

      navigate("/layout/homework-list", { state: data });
    } catch (err) {
      setErrors({ server: err.message || "Server error occurred" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-blue-800">Check Homework</h1>

      <form
        onSubmit={handleSearch}
        className="bg-white p-6 rounded-xl shadow-lg max-w-3xl mx-auto flex flex-col md:flex-row gap-4"
        noValidate
      >
        {/* ✅ CLASS DROPDOWN */}
        <div className="w-full">
          <label className="block text-sm font-medium mb-1">Class</label>
          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && titleRef.current.focus()}
            className={`w-full p-3 rounded-lg border ${
              errors.className ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {errors.className && (
            <p className="text-sm text-red-600 mt-1">{errors.className}</p>
          )}
        </div>

        {/* TITLE INPUT */}
        <div className="w-full">
          <label className="block text-sm font-medium mb-1">
            Homework Title
          </label>
          <input
            ref={titleRef}
            type="text"
            placeholder="e.g. Math, Eco, Algebra"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full p-3 rounded-lg border ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.title && (
            <p className="text-sm text-red-600 mt-1">{errors.title}</p>
          )}
        </div>

        {/* SEARCH BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-white font-medium transition ${
            loading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          <FiSearch className="text-lg" />
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/* SERVER ERROR */}
      {errors.server && (
        <p className="mt-4 max-w-3xl mx-auto text-red-700 bg-red-100 p-3 rounded-lg">
          {errors.server}
        </p>
      )}
    </div>
  );
};

export default Homework;
