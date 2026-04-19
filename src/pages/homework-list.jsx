import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BookOpen, ArrowLeft, CalendarDays, School } from "lucide-react";

const HomeworkList = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Data passed from HomeworkSearch
  const homeworkData = location.state || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-6">
      {/* HEADER */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-700 hover:underline"
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-800 mb-6 flex items-center gap-2">
          <BookOpen size={32} />
          Homework Details
        </h1>

        {/* EMPTY STATE */}
        {homeworkData.length === 0 && (
          <div className="bg-white p-8 rounded-xl shadow text-center text-gray-600">
            No homework available.
          </div>
        )}

        {/* HOMEWORK CARDS */}
        <div className="space-y-6">
          {homeworkData.map((hw) => (
            <div
              key={hw._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 border-l-8 border-blue-600"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {hw.title}
              </h2>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <School size={16} />
                  Class: <span className="font-medium">{hw.classValue}</span>
                </div>

                <div className="flex items-center gap-1">
                  <CalendarDays size={16} />
                  Date:{" "}
                  <span className="font-medium">
                    {new Date(hw.assignDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {hw.description && (
                <p className="text-gray-700 leading-relaxed">
                  {hw.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeworkList;
