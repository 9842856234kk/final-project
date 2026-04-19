import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../student/Sidebar";
import Navbar from "../student/Navbar";
import { Menu } from "lucide-react";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* ================= TOP NAVBAR ================= */}
      <div className="h-14 bg-white shadow flex items-center justify-between px-4 z-50">
        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu />
        </button>

        {/* CENTER / TITLE / NAVBAR */}
        <div className="flex-1">
          <Navbar />
        </div>
      </div>

      {/* ================= BODY ================= */}
      <div className="flex flex-1 overflow-hidden">
        {/* ================= DESKTOP SIDEBAR ================= */}
        <div className="hidden md:block w-64 bg-white shadow">
          <Sidebar />
        </div>

        {/* ================= MOBILE SIDEBAR (DRAWER) ================= */}
        {open && (
          <div className="fixed inset-0 z-50 flex">
            {/* SIDEBAR */}
            <div className="w-64 bg-white shadow-lg">
              <Sidebar />
            </div>

            {/* OVERLAY */}
            <div
              className="flex-1 bg-black opacity-40"
              onClick={() => setOpen(false)}
            />
          </div>
        )}

        {/* ================= MAIN CONTENT ================= */}
        <div className="flex-1 overflow-auto p-2 md:p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
