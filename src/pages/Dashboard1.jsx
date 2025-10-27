// src/pages/Dashboard1.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { APPOINTMENTS,BASEURL, DOCTORS,OPERATIONS } from "../config/constant";
import {
  VictoryChart,
  VictoryBar,
  VictoryLine,
  VictoryAxis,
  VictoryLegend,
} from "victory";
import {
  FaUserMd,
  FaHeartbeat,
  FaUserPlus,
  FaDollarSign,
} from "react-icons/fa";

const Dashboard1 = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [operations, setOperations] = useState([]);

  //for Appointments section

  const getAllAppointments = async () => {
    try {
      const response = await axios.get(APPOINTMENTS);
      setAppointments(response.data); 
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    getAllAppointments();
  }, []);

  // for doctors section

  const getDoctors = async () => {
    try {
      const response = await axios.get(DOCTORS);
      setDoctors(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
    
  }; 
   useEffect(() => {
    getDoctors();
  }, []);

  // for operations section

  const getOperations = async () => {
    try {
      const response = await axios.get(OPERATIONS);
      setOperations(response.data)
    } catch (error) {
      console.error("Error fetching operations:", error);
    }
    
  };
  useEffect(() => {
    getOperations();
  }, []);


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Heading */}
      <h1 className="text-2xl font-semibold text-blue-600 mb-6">Dashboard 1</h1>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Appointment Card */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-gray-700 font-medium">Appointments</h2>
            <FaUserMd className="text-blue-500 text-xl" />
          </div>
          <p className="text-2xl font-bold text-gray-800">650</p>
          <VictoryChart
            height={80}
            padding={{ top: 0, bottom: 20, left: 30, right: 30 }}
          >
            <VictoryLine
              style={{ data: { stroke: "#3B82F6" } }}
              data={[
                { x: 1, y: 2 },
                { x: 2, y: 4 },
                { x: 3, y: 3 },
                { x: 4, y: 6 },
              ]}
            />
          </VictoryChart>
        </div>

        {/* Operations */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-gray-700 font-medium">Operations</h2>
            <FaHeartbeat className="text-red-500 text-xl" />
          </div>
          <p className="text-2xl font-bold text-gray-800">54</p>
          <VictoryChart
            height={80}
            padding={{ top: 0, bottom: 20, left: 30, right: 30 }}
          >
            <VictoryLine
              style={{ data: { stroke: "#EF4444" } }}
              data={[
                { x: 1, y: 3 },
                { x: 2, y: 5 },
                { x: 3, y: 4 },
                { x: 4, y: 6 },
              ]}
            />
          </VictoryChart>
        </div>

        {/* New Patients */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-gray-700 font-medium">New Patients</h2>
            <FaUserPlus className="text-green-500 text-xl" />
          </div>
          <p className="text-2xl font-bold text-gray-800">129</p>
          <VictoryChart
            height={80}
            padding={{ top: 0, bottom: 20, left: 30, right: 30 }}
          >
            <VictoryLine
              style={{ data: { stroke: "#22C55E" } }}
              data={[
                { x: 1, y: 2 },
                { x: 2, y: 3 },
                { x: 3, y: 5 },
                { x: 4, y: 7 },
              ]}
            />
          </VictoryChart>
        </div>

        {/* Earnings */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-gray-700 font-medium">Earnings</h2>
            <FaDollarSign className="text-yellow-500 text-xl" />
          </div>
          <p className="text-2xl font-bold text-gray-800">$20,212</p>
          <VictoryChart
            height={80}
            padding={{ top: 0, bottom: 20, left: 30, right: 30 }}
          >
            <VictoryBar
              style={{ data: { fill: "#EAB308" } }}
              data={[
                { x: "A", y: 3 },
                { x: "B", y: 5 },
                { x: "C", y: 2 },
                { x: "D", y: 4 },
              ]}
            />
          </VictoryChart>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Hospital Survey Chart */}
        <div className="bg-white p-5 rounded-xl shadow lg:col-span-2">
          <h2 className="text-gray-700 font-semibold mb-4">Hospital Survey</h2>
          <VictoryChart domainPadding={20} height={250}>
            <VictoryAxis
              tickValues={[1, 2, 3, 4, 5, 6]}
              tickFormat={[
                "Jan-24",
                "Feb-24",
                "Mar-24",
                "Apr-24",
                "May-24",
                "Jun-24",
              ]}
            />
            <VictoryAxis dependentAxis tickFormat={(x) => `${x}`} />
            <VictoryBar
              data={[
                { x: 1, y: 70 },
                { x: 2, y: 65 },
                { x: 3, y: 80 },
                { x: 4, y: 90 },
                { x: 5, y: 85 },
                { x: 6, y: 95 },
              ]}
              style={{ data: { fill: "#3B82F6" } }}
            />
            <VictoryBar
              data={[
                { x: 1, y: 50 },
                { x: 2, y: 55 },
                { x: 3, y: 60 },
                { x: 4, y: 70 },
                { x: 5, y: 75 },
                { x: 6, y: 80 },
              ]}
              style={{ data: { fill: "#22C55E" } }}
            />
            <VictoryLegend
              x={50}
              y={220}
              orientation="horizontal"
              gutter={20}
              data={[
                { name: "New Patients", symbol: { fill: "#3B82F6" } },
                { name: "Old Patients", symbol: { fill: "#22C55E" } },
              ]}
            />
          </VictoryChart>
        </div>

        {/* Right-side boxes */}
        <div className="flex flex-col gap-6">
          {/* Appointments Box */}
          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h2 className="text-gray-700 font-semibold mb-2">
              Total Appointments
            </h2>
            <p className="text-2xl font-bold text-gray-800 mb-3">128</p>
            <div className="flex justify-around">
              <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-sm font-medium">
                Completed: 73
              </div>
              <div className="bg-green-100 text-green-600 px-3 py-1 rounded-lg text-sm font-medium">
                Uncompleted: 55
              </div>
            </div>
          </div>

          {/* Revenue Box */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-gray-700 font-semibold mb-2">Revenue</h2>
            <p className="text-2xl font-bold text-gray-800 mb-3">$4,538</p>
            <VictoryChart
              height={100}
              padding={{ top: 10, bottom: 30, left: 40, right: 30 }}
            >
              <VictoryBar
                style={{ data: { fill: "#3B82F6", borderRadius: 8 } }}
                data={[
                  { x: "Mon", y: 4 },
                  { x: "Tue", y: 6 },
                  { x: "Wed", y: 5 },
                  { x: "Thu", y: 7 },
                  { x: "Fri", y: 8 },
                  { x: "Sat", y: 6 },
                ]}
              />
            </VictoryChart>
          </div>
        </div>
      </div>

      {/* Appointments + Doctor Status Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Appointments Table (60%) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-700 font-semibold mb-4">
            Recent Appointments
          </h2>
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-2 px-4 text-left">Patient</th>
                <th className="py-2 px-4 text-left">Doctor</th>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Disease</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt.id} className="border-t hover:bg-gray-50">
                  <td className="py-2 px-4 flex items-center space-x-2">
                    <img
                      src={appt.patientImage}
                      alt={appt.patientName}
                      className="w-8 h-8 rounded-full border"
                    />
                    <span>{appt.patientName}</span>
                  </td>
                  <td className="py-2 px-4">{appt.doctorName}</td>
                  <td className="py-2 px-4">{appt.date}</td>
                  <td className={`py-2 px-4 font-medium ${appt.statusColor}`}>
                    {appt.disease}
                  </td>
                  <td className="py-2 px-4 flex space-x-2">
                    {appt.actions.edit && (
                      <button className="text-blue-500 hover:text-blue-700 text-sm">
                        Edit
                      </button>
                    )}
                    {appt.actions.delete && (
                      <button className="text-red-500 hover:text-red-700 text-sm">
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Doctor Status Table (40%) */}
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-700 font-semibold">Doctor Status</h2>
            <span className="text-blue-500 text-sm font-medium cursor-pointer">
              Views All
            </span>
          </div>
          <table className="min-w-full">
            <thead>
              <tr className="text-gray-600 text-sm border-b">
                <th className="text-left py-2">Doctor Name</th>
                <th className="text-left py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr
                  key={doc.id}
                  className="border-b hover:bg-gray-50 text-sm text-gray-700"
                >
                  <td className="flex items-center space-x-2 py-2">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-8 h-8 rounded-full border"
                    />
                    <span>{doc.name}</span>
                  </td>
                  <td className="py-2">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-medium ${
                        doc.status === "Available"
                          ? "bg-green-100 text-green-600"
                          : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      {doc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operations Table */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-gray-700 font-semibold mb-4">Operations</h2>
        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-2 px-4 text-left">Patient</th>
              <th className="py-2 px-4 text-left">Doctors Team</th>
              <th className="py-2 px-4 text-left">Operation Date</th>
              <th className="py-2 px-4 text-left">Duration</th>
              <th className="py-2 px-4 text-left">Anesthesia</th>
              <th className="py-2 px-4 text-left">Report Date</th>
              <th className="py-2 px-4 text-left">Disease</th>
            </tr>
          </thead>
          <tbody>
            {operations.map((op) => (
              <tr key={op.id} className="border-t hover:bg-gray-50">
                <td className="py-2 px-4 flex items-center space-x-2">
                  <img
                    src={op.patientImage}
                    alt={op.patientName}
                    className="w-8 h-8 rounded-full border"
                  />
                  <span>{op.patientName}</span>
                </td>
                <td className="py-2 px-4 flex space-x-1">
                  {op.doctorsTeam.map((doc, idx) => (
                    <img
                      key={idx}
                      src={doc}
                      alt={`Doctor ${idx + 1}`}
                      className="w-6 h-6 rounded-full border"
                    />
                  ))}
                </td>
                <td className="py-2 px-4">{op.dateOfOperation}</td>
                <td className="py-2 px-4">{op.duration}</td>
                <td className="py-2 px-4">{op.anesthesiaType}</td>
                <td className="py-2 px-4">{op.reportDate}</td>
                <td className="py-2 px-4 font-medium text-gray-700">{op.disease}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard1;
