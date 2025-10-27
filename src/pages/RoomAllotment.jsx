import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, Search } from "lucide-react";
import { ROOMALLOTMENT,BASEURL} from "../config/constant";

const RoomAllotment = () => {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");

 const getRoomAllotment=async () => {
  try {
    const response=await axios.get(ROOMALLOTMENT)
    setRooms(response.data)
  } catch (error) {
     console.log("err while fetching Alldoctors",error)
  }
 
 };

  useEffect(() => {
     getRoomAllotment()
    }, []);

  const filteredRooms = rooms.filter(
    (room) =>
      room.patientName.toLowerCase().includes(search.toLowerCase()) ||
      room.doctorAssigned.toLowerCase().includes(search.toLowerCase()) ||
      room.roomNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Heading + Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-start mb-6 gap-3">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 md:mb-0">
          Room Allotment
        </h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search
            size={18}
            className="absolute left-3 top-2.5 text-gray-400"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold w-12">
                {/* empty checkbox cell for alignment */}
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Room No
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Patient Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Room Type
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Admission Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Gender
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Mobile
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Doctor Assigned
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Amount Charged
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredRooms.map((room) => (
              <tr
                key={room.id}
                className="border-t hover:bg-gray-100 transition-all"
              >
                {/* Checkbox column */}
                <td className="px-4 py-4">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </td>

                <td className="px-6 py-4 text-gray-700 font-medium">
                  {room.roomNo}
                </td>

                <td className="px-6 py-4 flex items-center gap-3">
                  <img
                    src={room.patientImage}
                    alt={room.patientName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="text-gray-800 font-semibold">
                    {room.patientName}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-700">{room.roomType}</td>
                <td className="px-6 py-4 text-gray-700">
                  {room.admissionDate}
                </td>
                <td className="px-6 py-4 text-gray-700">{room.gender}</td>
                <td className="px-6 py-4 text-gray-700">{room.mobile}</td>
                <td className="px-6 py-4 text-gray-700">
                  {room.doctorAssigned}
                </td>
                <td className="px-6 py-4 text-gray-700">
                  {room.amountCharged}
                </td>

                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Pencil size={18} />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredRooms.length === 0 && (
              <tr>
                <td
                  colSpan="10"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No room allotment records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoomAllotment;
