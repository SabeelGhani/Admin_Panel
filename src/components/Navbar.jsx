// src/components/Navbar.jsx
import { FaSearch, FaBell, FaBars } from "react-icons/fa";
import navbarlogo1 from "../assets/navbarlogo1.png"; // your logo path

const Navbar = ({ toggleSidebar }) => {
  return (
    <nav className="flex items-center justify-between bg-white shadow px-2 py-1">
      {/* Left: Toggle + Logo */}
      <div className="flex items-center space-x-4 w-full">
        {/* Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-gray-200 focus:outline-none"
        >
          <FaBars className="text-gray-700 text-xl" />
        </button>

        {/* Logo */}
        <img src={navbarlogo1} alt="Logo" className="h-16 object-contain" />

        {/* Middle: Search Box */}
        <div className="relative w-100">
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-700 bg-gray-200"
          />
          <FaSearch className="absolute left-3 top-3 text-gray-700" />
        </div>
      </div>

      {/* Right: Notification + Profile */}
      <div className="flex items-center justify-end space-x-6">
        {/* Bell Icon */}
        <div className="relative">
          <FaBell className="text-gray-600 text-xl cursor-pointer hover:text-blue-600" />
          <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs w-3.5 h-3.5 rounded-full flex items-center justify-center">
            •
          </span>
        </div>

        {/* Profile */}
        <div className="flex items-center space-x-1 cursor-pointer mr-9">
          <img
            src="https://randomuser.me/api/portraits/men/45.jpg"
            alt="User"
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <p className="font-semibold text-gray-800">John Doe</p>
            <p className="text-sm text-600">Active</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
