import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import NavbarA from "./NavbarA";
import SidebarA from "./SidebarA";

export default function Layouta() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen((s) => !s);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar column */}
      <SidebarA isOpen={isSidebarOpen} />

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        {/* Navbar receives toggle function */}
        <NavbarA toggleSidebar={toggleSidebar} />

        {/* Page content */}
        <main
          className={`flex-1 overflow-auto transition-all duration-300 ${
            isSidebarOpen ? "pl-0" : "pl-0"
          }`}
        >
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
