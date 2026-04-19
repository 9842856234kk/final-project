import React from "react";
import { FaUserCog } from "react-icons/fa";

const NavbarA = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">
        Welcome to Teacher Panel
      </h1>
      <div className="flex items-center gap-4">
        <FaUserCog className="text-gray-700 text-xl cursor-pointer hover:text-gray-900 transition-colors duration-300" />
        <span className="text-gray-700 font-medium cursor-pointer hover:text-gray-900 transition-colors duration-300">
          Setting
        </span>
      </div>
    </header>
  );
};

export default NavbarA;
