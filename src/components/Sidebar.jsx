import {
  FaTachometerAlt,
  FaUserMd,
  FaBed,
  FaTint,
  FaList,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-auto w-55 bg-white shadow-lg flex flex-col justify-between">

      {/* Profile Section */}
      <div>
        <div className="flex flex-col items-center py-6 border-b border-gray-200">
          <img
            src="https://randomuser.me/api/portraits/men/45.jpg"
            alt="Profile"
            className="w-16 h-16 border-solid"
          />
          <h2 className="mt-2 text-gray-800 font-semibold">John Doe</h2>
          <p className="text-gray-500 text-sm">Admin</p>
        </div>

        {/* Menu Links */}
        <nav className="mt-6 px-4 space-y-2">
          <NavLink
            to="/dashboard1"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 ${
                isActive ? "bg-blue-100 text-blue-600" : ""
              }`
            }
          >
            <FaTachometerAlt className="text-lg" />
            Dashboard 1
          </NavLink>

          <NavLink
            to="/dashboard2"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 ${
                isActive ? "bg-blue-100 text-blue-600" : ""
              }`
            }
          >
            <FaTachometerAlt className="text-lg" />
            Dashboard 2
          </NavLink>

          <NavLink
            to="/alldoctors"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 ${
                isActive ? "bg-blue-100 text-blue-600" : ""
              }`
            }
          >
            <FaUserMd className="text-lg" />
            All Doctors
          </NavLink>

          <NavLink
            to="/roomallotment"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 ${
                isActive ? "bg-blue-100 text-blue-600" : ""
              }`
            }
          >
            <FaBed className="text-lg" />
            Room Allotment
          </NavLink>

          <NavLink
            to="/bloodstock"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 ${
                isActive ? "bg-blue-100 text-blue-600" : ""
              }`
            }
          >
            <FaTint className="text-lg" />
            Blood Stock
          </NavLink>

          <NavLink
            to="/departmentslist"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 ${
                isActive ? "bg-blue-100 text-blue-600" : ""
              }`
            }
          >
            <FaList className="text-lg" />
            Departments List
          </NavLink>
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 text-center text-sm text-gray-500">
        © 2025 Hospital Admin
      </div>
      
    </div>
  );
};

export default Sidebar;
