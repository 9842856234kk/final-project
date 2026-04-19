import React from "react";
import { createBrowserRouter } from "react-router-dom";

// Admin Components
import ClassSubject from "../admin/Class-Subject";
import Admissiona from "../admin/Admissiona";
import Teachersa from "../admin/Teachers-Admission";
import HomeAdmin from "../admin/HomeAdmin";
import ResultByTeachers from "../admin/ResultByTeachers";
import ResultAdmin from "../admin/ResultAdmin";
import ResultHistory from "../admin/Resulthistory";
import HomeworkAdmin from "../admin/HomeworkAdmin";
import FeeAdmin from "../admin/FeeAdmin";
import AttendanceAdmin from "../admin/AttendanceAdmin";
import Layouta from "../admin/Layouta";

// User Layout and Pages
import Layout from "../layout/Layout";
import Home from "../pages/Home";
import Result from "../pages/Result";
import Admission from "../pages/Admission";
import Fee from "../pages/Fee";
import Attendence from "../pages/Attendence";
import Homework from "../pages/Homework";
import HomeworkList from "../pages/homework-list";
import Marksheet from "../pages/Marksheet";

// Authentication Pages
import LoginForm from "../student/Login-form";
import AdminLogin from "../student/AdminLogin";
import UserRegistration from "../student/UserRegistration";
import AdminRegistration from "../student/AdminRegistration";
import FeeDetails from "../pages/feedetails";

// Error Page
// eslint-disable-next-line react-refresh/only-export-components
function NotFound() {
  return (
    <div className="flex justify-center items-center h-screen bg-red-100">
      <div className="p-6 border-2 border-red-500 bg-white text-center rounded-xl shadow-md">
        <h1 className="text-2xl font-semibold text-red-600 underline mb-3">
          404 - Page Not Found
        </h1>
        <p>The page you’re trying to visit does not exist.</p>
      </div>
    </div>
  );
}

// ✅ Router Configuration
export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginForm />,
    errorElement: <NotFound />,
  },
  {
    path: "/user-registration",
    element: <UserRegistration />,
  },
  {
    path: "/admin-registration",
    element: <AdminRegistration />,
  },
  {
    path: "/admin",
    element: <AdminLogin />,
  },

  {
    path: "/layout",
    element: <Layout />,
    children: [
      { path: "home", element: <Home /> },
      { path: "admission", element: <Admission /> },
      { path: "result", element: <Result /> },
      { path: "fee", element: <Fee /> },
      { path: "attendance", element: <Attendence /> },
      { path: "homework", element: <Homework /> },
      { path: "marksheet", element: <Marksheet /> },
      { path: "homework-list", element: <HomeworkList /> },
      { path: "feedetails", element: <FeeDetails /> },
    ],
  },
  {
    path: "/layouta",
    element: <Layouta />,
    children: [
      { path: "Admissiona", element: <Admissiona /> },
      { path: "Class-Subject", element: <ClassSubject /> },
      { path: "Teachersa", element: <Teachersa /> },
      { path: "homea", element: <HomeAdmin /> },
      { path: "ResultByTeachers", element: <ResultByTeachers /> },
      { path: "resulta", element: <ResultAdmin /> },
      { path: "resultahistory", element: <ResultHistory /> },
      { path: "feea", element: <FeeAdmin /> },
      { path: "attendancea", element: <AttendanceAdmin /> },
      { path: "homeworka", element: <HomeworkAdmin /> },
    ],
  },
]);
