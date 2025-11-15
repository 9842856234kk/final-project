import { Outlet } from "react-router-dom";
import Navbar from "../student/Navbar";
import Sidebar from "../student/Sidebar";

export default function Layout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className=" bg-blue-100 flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
