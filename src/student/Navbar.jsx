
// import { IoSettingsSharp } from "react-icons/io5";

// export default function Navbar() {
//   return (
//     <div className=" text-center items-center">
//       <div className="text-center items-center bg-slate-900 flex justify-between h-15">
      
//         <div className="text-bold text-gray-200 text-2xl">User-panel</div>
//         <div className="flex justify-center text-white gap-2 items-center pr-4">
//           <IoSettingsSharp />
//           <span> Setting </span>
//         </div>
//       </div>
//     </div>
//   );
// }












import React from "react";
import { FaUserCog } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">User Panel</h1>
      <div className="flex items-center gap-4">
        <FaUserCog className="text-gray-700 text-xl cursor-pointer hover:text-gray-900 transition-colors duration-300" />
        <span className="text-gray-700 font-medium cursor-pointer hover:text-gray-900 transition-colors duration-300">
          Setting
        </span>
      </div>
    </header>
  );
};

export default Navbar;
