import React, { useEffect, useState } from "react";
import axios from "axios";
import { ALL_DOCTORS, BASEURL } from "../config/constant";

const AllDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  const getAllDoctors=async()=>{
    try {
          const response=await axios.get(ALL_DOCTORS)
 setDoctors(response.data)
    } catch (error) {
      console.log("err while fetching Alldoctors",error)
    }
    
   
  };
   useEffect(() => {
   getAllDoctors()
  }, []);


  
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">All Doctors</h1>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-4">Doctor Name</th>
              <th className="p-4">Department</th>
              <th className="p-4">Availability</th>
              <th className="p-4">Email</th>
              <th className="p-4">Degree</th>
              <th className="p-4">Experience</th>
              <th className="p-4">Consultation Fee</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr
                key={doctor.id}
                className="border-b hover:bg-gray-50 transition"
              >
                {/* Checkbox + Doctor Name + Picture */}
                <td className="p-4 flex items-center space-x-3">
                  <input type="checkbox" className="mr-2" />
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-gray-900">
                    {doctor.name}
                  </span>
                </td>

                <td className="p-4 text-gray-700">{doctor.department}</td>

                <td
                  className={`p-4 font-medium ${
                    doctor.availability === "Available"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {doctor.availability}
                </td>

                <td className="p-4 text-gray-600">{doctor.email}</td>
                <td className="p-4 text-gray-600">{doctor.degree}</td>
                <td className="p-4 text-gray-600">{doctor.experience}</td>
                <td className="p-4 text-gray-700 font-semibold">
                  {doctor.consultationFee}
                </td>

                {/* Action Buttons */}
                <td className="p-4 text-center space-x-2">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllDoctors;
