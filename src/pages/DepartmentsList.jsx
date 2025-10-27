import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, Search } from "lucide-react";
import { DEPARTMENTLIST } from "../config/constant";

const DepartmentsList = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");

  const getDepartments = async () => {
    try {
      const response = await axios.get(DEPARTMENTLIST);
      setDepartments(response.data);
    } catch (error) {
      console.log("Error fetching Department List:", error);
    }
  };

  useEffect(() => {
    getDepartments();
  }, []);

  return (
    <div className="p-6">
      {/* Heading + Search */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Departments List</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg py-2 px-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border rounded-lg">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Department List</th>
              <th className="p-3">Department Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Date</th>
              <th className="p-3">Department Head</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {departments.length > 0 ? (
              departments
                .filter((item) =>
                  item.departmentName
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item.id} className="border-t hover:bg-gray-50">
                    <td className="p-3 flex items-center">
                      <input type="checkbox" className="mr-2" />
                      {item.departmentList}
                    </td>
                    <td className="p-3">{item.departmentName}</td>
                    <td className="p-3">{item.description}</td>
                    <td className="p-3">{item.date}</td>
                    <td className="p-3">{item.departmentHead}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          item.status === "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3 flex space-x-2">
                      <button className="text-blue-500 hover:text-blue-700">
                        <Pencil size={18} />
                      </button>
                      <button className="text-red-500 hover:text-red-700">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No departments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DepartmentsList;
