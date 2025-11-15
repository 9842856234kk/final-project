// import React, { useState } from "react";
// import axios from "axios";

// export default function ResultAdmin() {
//   const [form, setForm] = useState({
//     studentName: "",
//     class: "",
//     rollNo: "",
//     english: "",
//     nepali: "",
//     math: "",
//     science: "",
//     social: "",
//     health: "",
//     computer: "",
//     moral: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await axios.post("http://localhost:5000/api/result/add-result", form);
//     alert("Result Saved Successfully ✔");
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold">Student Result Entry</h1>

//       <form onSubmit={handleSubmit} className="space-y-3 mt-4">
//         <input
//           name="studentName"
//           placeholder="Student Name"
//           onChange={handleChange}
//         />
//         <input name="class" placeholder="Class" onChange={handleChange} />
//         <input name="rollNo" placeholder="Roll No" onChange={handleChange} />

//         <h2 className="font-semibold mt-3">Enter Marks (Out of 100)</h2>

//         <input name="english" placeholder="English" onChange={handleChange} />
//         <input name="nepali" placeholder="Nepali" onChange={handleChange} />
//         <input name="math" placeholder="Math" onChange={handleChange} />
//         <input name="science" placeholder="Science" onChange={handleChange} />
//         <input name="social" placeholder="Social" onChange={handleChange} />
//         <input name="health" placeholder="Health" onChange={handleChange} />
//         <input name="computer" placeholder="Computer" onChange={handleChange} />
//         <input
//           name="moral"
//           placeholder="Moral/Optional"
//           onChange={handleChange}
//         />

//         <button className="px-4 py-2 bg-blue-600 text-white rounded">
//           Save Result
//         </button>
//       </form>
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
