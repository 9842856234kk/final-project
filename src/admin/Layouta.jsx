import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavbarA from "../admin/NavbarA";
import SidebarA from "../admin/SidebarA";
import { Menu } from "lucide-react";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* ================= NAVBAR ================= */}
      <div className="h-14 bg-white shadow flex items-center justify-between px-4 sticky top-0 z-50">
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu />
        </button>

        <div className="flex-1">
          <NavbarA />
        </div>
      </div>

      {/* ================= BODY ================= */}
      <div className="flex flex-1 overflow-hidden">
        {/* ================= SIDEBAR ================= */}
        <aside className="hidden md:block w-64 bg-white shadow h-full overflow-y-auto">
          <SidebarA />
        </aside>

        {/* ================= MOBILE SIDEBAR ================= */}
        {open && (
          <div className="fixed inset-0 z-50 flex">
            <aside className="w-64 bg-white shadow-lg h-full overflow-y-auto">
              <SidebarA />
            </aside>

            <div
              className="flex-1 bg-black opacity-40"
              onClick={() => setOpen(false)}
            />
          </div>
        )}

        {/* ================= CONTENT ================= */}
        <main className="flex-1 h-full overflow-y-auto p-2 md:p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
