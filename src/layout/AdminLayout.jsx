// src/layout/AdminLayout.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Top Navbar */}
      <Navbar toggleSidebar={toggleSidebar} />

      {/* Bottom Section: Sidebar + Main Content */}
      <div className="flex flex-1">
        {/* Sidebar on the left */}
        <div
          className={`transition-all duration-300 ${
            isSidebarOpen ? "w-56" : "w-0"
          } overflow-hidden`}
        >
          <Sidebar />
        </div>

        {/* Main Content on the right */}
        <main className="flex-1 p-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
