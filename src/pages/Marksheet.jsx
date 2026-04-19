import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/* ================= GRADE SYSTEM ================= */
const getGradePoint = (percent) => {
  if (percent >= 90) return { grade: "A+", point: 4.0 };
  if (percent >= 80) return { grade: "A", point: 3.6 };
  if (percent >= 70) return { grade: "B+", point: 3.2 };
  if (percent >= 60) return { grade: "B", point: 2.8 };
  if (percent >= 50) return { grade: "C+", point: 2.4 };
  if (percent >= 40) return { grade: "C", point: 2.0 };
  return { grade: "NG", point: 0.0 };
};

/* ================= LOGIC ================= */
const isNEBFinal = (cls, term) => {
  const classNum = String(cls);
  const termText = String(term || "").toLowerCase();

  return ["10", "11", "12"].includes(classNum) && termText.includes("final");
};

const getLogo = (cls, term) => {
  return isNEBFinal(cls, term) ? "/neb.jpeg" : "/kalika.jpg";
};

const Marksheet = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [grouped, setGrouped] = useState([]);

  useEffect(() => {
    if (!state) return;

    const dataArray = Array.isArray(state) ? state : [state];

    const groupedData = Object.values(
      dataArray.reduce((acc, r) => {
        const obtained =
          Number(r.theoryMarks || 0) + Number(r.practicalMarks || 0);

        const { grade, point } = getGradePoint(obtained);

        const key = `${r.studentName}_${r.term}`;

        if (!acc[key]) {
          acc[key] = {
            studentName: r.studentName,
            studentId: r.studentId,
            class: r.class,
            section: r.section,
            term: r.term,
            subjects: [],
          };
        }

        acc[key].subjects.push({
          subject: r.subject,
          credit: r.creditHour || 3,
          obtained,
          grade,
          point,
        });

        return acc;
      }, {}),
    );

    setGrouped(groupedData);
  }, [state]);

  return (
    <div className="bg-gray-200 py-10">
      {grouped.map((student, idx) => {
        const neb = isNEBFinal(student.class, student.term);
        const logo = getLogo(student.class, student.term);

        let totalCredit = 0;
        let totalPoints = 0;

        student.subjects.forEach((s) => {
          totalCredit += s.credit;
          totalPoints += s.point * s.credit;
        });

        const gpa = (totalPoints / totalCredit).toFixed(2);

        return (
          <div
            key={idx}
            className="max-w-5xl mx-auto bg-white p-8 mb-10 border"
          >
            {/* ================= HEADER ================= */}
            <div className="text-center relative mb-6">
              <img
                src={logo}
                alt="logo"
                className="w-16 h-16 absolute left-4 top-0"
              />

              {neb ? (
                <>
                  <h1 className="text-xl font-bold">
                    National Examination Board
                  </h1>
                  <h2>Government of Nepal</h2>
                  <p className="mt-2 font-semibold">
                    Secondary Education Examination (SEE)
                  </p>
                </>
              ) : (
                <>
                  <h1 className="text-xl font-bold">
                    Kalika Manavgyan Secondary School
                  </h1>
                  <h2>Internal Examination Department</h2>
                </>
              )}

              <p className="mt-2">
                Class {student.class} - {student.term}
              </p>
            </div>

            {/* ================= STUDENT INFO ================= */}
            <div className="grid grid-cols-2 gap-4 border p-4 mb-6 text-sm">
              <p>
                <b>Name:</b> {student.studentName}
              </p>
              <p>
                <b>Class:</b> {student.class}
              </p>
              <p>
                <b>Section:</b> {student.section}
              </p>
              <p>
                <b>Term:</b> {student.term}
              </p>
            </div>

            {/* ================= TABLE ================= */}
            <table className="w-full border text-sm">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">Subject</th>
                  <th className="border p-2">Credit</th>
                  <th className="border p-2">Grade</th>
                  {neb && <th className="border p-2">Grade Point</th>}
                </tr>
              </thead>

              <tbody>
                {student.subjects.map((s, i) => (
                  <tr key={i} className="text-center">
                    <td className="border p-2">{s.subject}</td>
                    <td className="border p-2">{s.credit}</td>
                    <td className="border p-2">{s.grade}</td>
                    {neb && <td className="border p-2">{s.point}</td>}
                  </tr>
                ))}

                <tr className="font-bold text-center bg-gray-100">
                  <td className="border p-2" colSpan="2">
                    GPA
                  </td>
                  <td className="border p-2" colSpan={neb ? 2 : 1}>
                    {gpa}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* ================= SIGNATURE ================= */}
            {neb && (
              <div className="flex justify-between mt-10 text-sm">
                <div>
                  <p>____________________</p>
                  <p>School Principal</p>
                </div>
                <div>
                  <p>____________________</p>
                  <p>Controller of Examinations</p>
                </div>
              </div>
            )}

            {/* ================= BUTTON ================= */}
            <div className="text-center mt-6 print:hidden">
              <button
                onClick={() => window.print()}
                className="bg-blue-700 text-white px-6 py-2 rounded mr-4"
              >
                Print
              </button>

              <button
                onClick={() => navigate(-1)}
                className="bg-gray-600 text-white px-6 py-2 rounded"
              >
                Back
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Marksheet;
