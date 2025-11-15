// import React, { useState } from "react";

// export default function HomeworkAdmin() {
//   const [form, setForm] = useState({
//     studentName: "",
//     class: "",
//     section: "",
//     rollNo: "",
//     date: "",
//     subject: "",
//     homeworkTitle: "",
//     homeworkDescription: "",
//     homeworkType: "",
//     submissionDate: "",
//     teacherName: "",
//     chapter: "",
//     remarks: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Homework Submitted:", form);
//     alert("Homework Saved Successfully ✔");
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">Assign Homework</h1>

//       <form onSubmit={handleSubmit} className="space-y-3">
//         <h2 className="font-semibold text-lg">Student Information</h2>

//         <input
//           name="studentName"
//           placeholder="Student Name"
//           onChange={handleChange}
//         />
//         <input name="class" placeholder="Class" onChange={handleChange} />
//         <input name="section" placeholder="Section" onChange={handleChange} />
//         <input name="rollNo" placeholder="Roll No" onChange={handleChange} />
//         <input name="date" type="date" onChange={handleChange} />

//         <h2 className="font-semibold text-lg mt-4">Homework Details</h2>

//         <input name="subject" placeholder="Subject" onChange={handleChange} />
//         <input
//           name="chapter"
//           placeholder="Chapter No / Lesson Name"
//           onChange={handleChange}
//         />
//         <input
//           name="homeworkTitle"
//           placeholder="Homework Title"
//           onChange={handleChange}
//         />

//         <textarea
//           name="homeworkDescription"
//           placeholder="Homework Description"
//           className="border p-2"
//           onChange={handleChange}
//         ></textarea>

//         <select name="homeworkType" onChange={handleChange}>
//           <option value="">Select Homework Type</option>
//           <option value="Homework">Homework</option>
//           <option value="Classwork">Classwork</option>
//           <option value="Project">Project Work</option>
//           <option value="Assignment">Assignment</option>
//         </select>

//         <input
//           name="submissionDate"
//           type="date"
//           placeholder="Submission Date"
//           onChange={handleChange}
//         />

//         <input
//           name="teacherName"
//           placeholder="Teacher Name"
//           onChange={handleChange}
//         />

//         <textarea
//           name="remarks"
//           placeholder="Remarks (Optional)"
//           className="border p-2"
//           onChange={handleChange}
//         ></textarea>

//         <button className="px-4 py-2 bg-blue-600 text-white rounded">
//           Save Homework
//         </button>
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

