// import React, { useState } from "react";

// export default function FacultyManagement() {
//   const [faculty, setFaculty] = useState("");
//   const [subject, setSubject] = useState("");

//   // Faculty → Subjects Mapping
//   const subjectsByFaculty = {
//     Science: [
//       "Physics",
//       "Chemistry",
//       "Biology",
//       "Mathematics",
//       "Computer Science",
//     ],
//     Management: ["Accounting", "Economics", "Business Studies", "Marketing"],
//     "Hotel Management": [
//       "Food Production",
//       "Front Office",
//       "Housekeeping",
//       "Hospitality",
//     ],
//   };

//   // Get the subjects for the selected faculty
//   const subjectOptions = faculty ? subjectsByFaculty[faculty] : [];

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Faculty: ${faculty}\nSubject: ${subject}`);
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-blue-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded-xl shadow-lg w-96 border border-gray-300"
//       >
//         <h2 className="text-2xl font-semibold text-center mb-4 underline">
//           Homework
//         </h2>

//         {/* Faculty Dropdown */}
//         <label className="block mb-2 font-medium">Select Faculty:</label>
//         <select
//           value={faculty}
//           onChange={(e) => {
//             setFaculty(e.target.value);
//             setSubject(""); // Reset subject when faculty changes
//           }}
//           className="w-full border border-gray-400 p-2 rounded mb-4"
//           required
//         >
//           <option value="">-- Choose Faculty --</option>
//           <option value="Science">Science</option>
//           <option value="Management">Management</option>
//           <option value="Hotel Management">Hotel Management</option>
//         </select>

//         {/* Subject Dropdown */}
//         <label className="block mb-2 font-medium">Select Subject:</label>
//         <select
//           value={subject}
//           onChange={(e) => setSubject(e.target.value)}
//           className="w-full border border-gray-400 p-2 rounded mb-4"
//           required
//           disabled={!faculty}
//         >
//           <option value="">-- Choose Subject --</option>
//           {subjectOptions.map((sub, index) => (
//             <option key={index} value={sub}>
//               {sub}
//             </option>
//           ))}
//         </select>
//         <label htmlFor="date">Date:</label><br />
//         <input type="date" name="date" />
//         <br />
//         <div className="flex justify-center items-center">
//           <button
//             type="submit"
//             className="bg-green-500 text-white p-2 cursor-pointer rounded hover:bg-red-500 "
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }













import React, { useState } from "react";

export default function Homework() {
  const [classValue, setClassValue] = useState("");
  const [subjectValue, setSubjectValue] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignDate, setAssignDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = () => {
    console.log({
      classValue,
      subjectValue,
      title,
      description,
      assignDate,
      dueDate,
    });
  };

  return (
    <div className="w-full p-6">
      <h1 className="text-3xl font-semibold mb-6">Homework</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6">
        {/* Class + Subject */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Class */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Class
            </label>
            <select
              className="w-full h-12 px-4 rounded-xl border"
              value={classValue}
              onChange={(e) => setClassValue(e.target.value)}
            >
              <option value="">Choose class</option>
              <option value="1">Class 1</option>
              <option value="2">Class 2</option>
              <option value="3">Class 3</option>
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Subject
            </label>
            <select
              className="w-full h-12 px-4 rounded-xl border"
              value={subjectValue}
              onChange={(e) => setSubjectValue(e.target.value)}
            >
              <option value="">Choose subject</option>
              <option value="math">Mathematics</option>
              <option value="eng">English</option>
              <option value="sci">Science</option>
            </select>
          </div>
        </div>

        {/* Title */}
        <div className="mt-6">
          <label className="block text-sm font-medium mb-1">
            Homework Title
          </label>
          <input
            type="text"
            placeholder="Enter homework title"
            className="w-full h-12 px-4 rounded-xl border"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Description */}
        <div className="mt-6">
          <label className="block text-sm font-medium mb-1">
            Homework Description
          </label>
          <textarea
            placeholder="Write homework details..."
            className="w-full p-4 rounded-xl border min-h-[120px]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Assign Date */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Assign Date
            </label>
            <input
              type="date"
              className="w-full h-12 px-4 rounded-xl border"
              value={assignDate}
              onChange={(e) => setAssignDate(e.target.value)}
            />
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              type="date"
              className="w-full h-12 px-4 rounded-xl border"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        {/* Submit */}
        <div className="mt-8 flex justify-end">
          <button
            className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg shadow-md hover:bg-blue-700"
            onClick={handleSubmit}
          >
            Assign Homework
          </button>
        </div>
      </div>
    </div>
  );
}

