// export default function Result() {
//   return (
//     <div className="flex-col flex justify-center items-center bg-blue-100 h-screen  ">
//       <div className="h-100 w-80 shadow-lg border-gray-300 rounded-2xl p-10 bg-white">
//         <div className="text-center py-4 underline underline-offset-2">
//           {" "}
//           Student Result Form
//         </div>
//         <div className="py-2">
//           <label htmlFor="text">Full-name</label>
//         </div>
//         <div>
//           <input className="border" type="text" />
//         </div>

//         <div className="py-2">
//           <label htmlFor="number"></label>Class:
//         </div>
//         <div>
//           <input className="border" type="number" />{" "}
//         </div>
//         <div className="py-2">
//           <label htmlFor="date">Date of birth</label>
//         </div>
//         <div className="py-4 ">
//           <input className="border" type="date" />
//         </div>
//         <div className="mt-4 flex items-center text-center justify-center">
//           <button className="border text-white rounded p-2 flex justify-center items-center bg-green-500 hover: cursor-pointer hover:bg-red-500 h">
//             Result
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }











import React, { useState } from "react";

const ResultPage = () => {
  const [studentID, setStudentID] = useState("");
  const [examType, setExamType] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleFetchResult = () => {
    if (!studentID || !examType) {
      setError("Please enter Student ID and select Exam Type");
      return;
    }

    // Fetch result from backend (replace with your API)
    fetch(`http://localhost:8080/api/results/${studentID}?examType=${examType}`)
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setResult(data);
          setError("");
        } else {
          setError("Result not found!");
          setResult(null);
        }
      });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Check Your Result</h1>

      {/* Input Section */}
      <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter Student ID"
          value={studentID}
          onChange={(e) => setStudentID(e.target.value)}
          className="border p-3 rounded-md w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={examType}
          onChange={(e) => setExamType(e.target.value)}
          className="border p-3 rounded-md w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Exam Type</option>
          <option value="FIRST TERMINAL EXAMINATION - 2081">
            FIRST TERMINAL EXAMINATION - 2081
          </option>
          <option value="SECOND TERMINAL EXAMINATION - 2081">
            SECOND TERMINAL EXAMINATION - 2081
          </option>
        </select>
        <button
          onClick={handleFetchResult}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
        >
          Get Result
        </button>
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Result Section */}
      {result && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Student Result</h2>
            <div>
              <button className="bg-green-500 text-white px-4 py-2 rounded-md mr-2 hover:bg-green-600">
                Print
              </button>
              <button className="bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600">
                Download PDF
              </button>
            </div>
          </div>

          {/* Student Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <strong>Name:</strong> {result.StudentName}
            </div>
            <div>
              <strong>Class:</strong> {result.CLASS}
            </div>
            <div>
              <strong>Section:</strong> {result.Section}
            </div>
            <div>
              <strong>Roll No:</strong> {result.RollNo}
            </div>
            <div>
              <strong>Date of Birth:</strong> {result.DateofBMiti}
            </div>
            <div>
              <strong>Exam:</strong> {result.ExamType}
            </div>
            <div>
              <strong>Percentage:</strong> {result.PERCENTAGE}%
            </div>
            <div>
              <strong>Position:</strong> {result.POSITION}
            </div>
          </div>

          {/* Marks Table */}
          <table className="w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">S.N.</th>
                <th className="border p-2">Subject</th>
                <th className="border p-2">Full Marks</th>
                <th className="border p-2">Pass Marks</th>
                <th className="border p-2">Obtained Marks</th>
              </tr>
            </thead>
            <tbody>
              {result.marks.map((item, index) => (
                <tr key={index} className="text-center">
                  <td className="border p-2">{index + 1}</td>
                  <td className="border p-2">{item.SUBJECT}</td>
                  <td className="border p-2">{item.FULLMARKS}</td>
                  <td className="border p-2">{item.PASSMARKS}</td>
                  <td className="border p-2">{item.OBTMARKS}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ResultPage;
