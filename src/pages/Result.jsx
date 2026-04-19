import React, { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const API_CLASS = "http://localhost:5000/api/classsubjects";
const API_SECTION = "http://localhost:5000/api/sections";
const API_TERM = "http://localhost:5000/api/terms";

// ✅ FIXED (same as ResultAdmin)
const API_STUDENTS = "http://localhost:5000/api/admission";

const API_RESULT = "http://localhost:5000/api/resultf/search";

const StudentResult = () => {
  const [classes, setClasses] = useState([]);
  const [sectionsByClass, setSectionsByClass] = useState({});
  const [terms, setTerms] = useState([]);
  const [students, setStudents] = useState([]);

  const [Class, setClass] = useState("");
  const [Section, setSection] = useState("");
  const [Term, setTerm] = useState("");
  const [Student, setStudent] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const normalize = (str) => str?.trim().toLowerCase();

  /* ================= FETCH OPTIONS ================= */
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [classRes, sectionRes, termRes] = await Promise.all([
          fetch(API_CLASS),
          fetch(API_SECTION),
          fetch(API_TERM),
        ]);

        const classData = await classRes.json();
        const sectionData = await sectionRes.json();
        const termData = await termRes.json();

        const uniqueClasses = [
          ...new Set((classData.data || []).map((c) => c.className?.trim())),
        ];
        setClasses(uniqueClasses);

        const sectionsMap = {};
        (sectionData.data || []).forEach((s) => {
          const cls = normalize(s.className);
          const sec = s.name?.trim();
          if (!cls || !sec) return;
          if (!sectionsMap[cls]) sectionsMap[cls] = [];
          if (!sectionsMap[cls].includes(sec)) sectionsMap[cls].push(sec);
        });

        setSectionsByClass(sectionsMap);
        setTerms(termData.data || []);
      } catch (err) {
        console.error("Fetch option error:", err);
      }
    };

    fetchOptions();
  }, []);

  /* ================= FETCH STUDENTS (FIXED) ================= */
  useEffect(() => {
    if (!Class || !Section) {
      setStudents([]);
      setStudent("");
      return;
    }

    const fetchStudents = async () => {
      try {
        const res = await fetch(
          `${API_STUDENTS}?class=${encodeURIComponent(
            Class,
          )}&section=${encodeURIComponent(Section)}`,
        );

        const data = await res.json();

        console.log("Students API Response:", data);

        // ✅ FIX: handle both formats
        const studentList = Array.isArray(data) ? data : data.data || [];

        setStudents(studentList);
      } catch (err) {
        console.error("Student fetch error:", err);
        setStudents([]);
      }
    };

    fetchStudents();
  }, [Class, Section]);

  /* ================= SEARCH ================= */
  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");

    if (!Class || !Section || !Term || !Student) {
      setError("Please select all fields");
      return;
    }

    try {
      const res = await fetch(
        `${API_RESULT}?class=${encodeURIComponent(
          Class,
        )}&section=${encodeURIComponent(Section)}&term=${encodeURIComponent(
          Term,
        )}&studentId=${encodeURIComponent(Student)}`,
      );

      if (!res.ok) throw new Error();

      const data = await res.json();

      navigate("/layout/marksheet", {
        state: Array.isArray(data) ? data : [data],
      });
    } catch {
      setError("Result not found");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-green-200 to-teal-400">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">🎓 Check Result</h1>

      <form
        onSubmit={handleSearch}
        className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row gap-4"
      >
        {/* CLASS */}
        <select
          value={Class}
          onChange={(e) => {
            setClass(e.target.value);
            setSection("");
            setStudent("");
          }}
          className="border p-3 rounded w-full"
        >
          <option value="">Select Class</option>
          {classes.map((cls) => (
            <option key={cls}>{cls}</option>
          ))}
        </select>

        {/* SECTION */}
        <select
          value={Section}
          onChange={(e) => {
            setSection(e.target.value);
            setStudent("");
          }}
          className="border p-3 rounded w-full"
          disabled={!Class}
        >
          <option value="">Select Section</option>
          {(sectionsByClass[normalize(Class)] || []).map((sec) => (
            <option key={sec}>{sec}</option>
          ))}
        </select>

        {/* ✅ STUDENT (FIXED) */}
        <select
          value={Student}
          onChange={(e) => setStudent(e.target.value)}
          className="border p-3 rounded w-full"
          disabled={!students.length}
        >
          <option value="">
            {students.length ? "Select Student" : "No Students Found"}
          </option>

          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.fullName || s.StudentName || "Unnamed"}
            </option>
          ))}
        </select>

        {/* TERM */}
        <select
          value={Term}
          onChange={(e) => setTerm(e.target.value)}
          className="border p-3 rounded w-full"
        >
          <option value="">Select Term</option>
          {terms.map((t) => (
            <option key={t._id} value={t.name || t}>
              {t.name || t}
            </option>
          ))}
        </select>

        <button className="bg-blue-600 text-white px-6 py-3 rounded flex items-center gap-2">
          <FiSearch /> Search
        </button>
      </form>

      {error && <p className="mt-4 text-red-600">{error}</p>}
    </div>
  );
};

export default StudentResult;
