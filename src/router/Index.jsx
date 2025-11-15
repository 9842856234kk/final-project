import React from "react";
import { createBrowserRouter } from "react-router-dom";

// Admin Components
import HomeAdmin from "../admin/HomeAdmin";
import ResultAdmin from "../admin/ResultAdmin";
import HomeworkAdmin from "../admin/HomeworkAdmin";
import FeeAdmin from "../admin/FeeAdmin";
import AttendenceAdmin from "../admin/AttendenceAdmin";
import Layouta from "../admin/Layouta";

// User Layout and Pages
import Layout from "../layout/Layout";
import Home from "../pages/Home";
import Result from "../pages/Result";
import Fee from "../pages/Fee";
import Attendence from "../pages/Attendence";
import Homework from "../pages/Homework";

// Authentication Pages
import LoginForm from "../student/Login-form";
import AdminLogin from "../student/AdminLogin";
import Register from "../student/Registration";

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
    path: "/register",
    element: <Register />,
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
      { path: "result", element: <Result /> },
      { path: "fee", element: <Fee /> },
      { path: "attendance", element: <Attendence /> },
      { path: "homework", element: <Homework /> },
    ],
  },
  {
    path: "/layouta",
    element: <Layouta />,
    children: [
      { path: "homea", element: <HomeAdmin /> },
      { path: "resulta", element: <ResultAdmin /> },
      { path: "feea", element: <FeeAdmin /> },
      { path: "attendencea", element: <AttendenceAdmin /> },
      { path: "homeworka", element: <HomeworkAdmin /> },
    ],
  },
]);
