// src/pages/Dashboard2.jsx
import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

const doctorData = [
  { name: "Jan 24", Doctor1: 120, Doctor2: 150, Doctor3: 100 },
  { name: "Feb 24", Doctor1: 160, Doctor2: 180, Doctor3: 140 },
  { name: "Mar 24", Doctor1: 130, Doctor2: 170, Doctor3: 160 },
  { name: "Apr 24", Doctor1: 200, Doctor2: 150, Doctor3: 120 },
  { name: "May 24", Doctor1: 140, Doctor2: 250, Doctor3: 180 },
  { name: "Jun 24", Doctor1: 180, Doctor2: 190, Doctor3: 160 },
];

const roomData = [
  { name: "Occupied", value: 65 },
  { name: "Available", value: 35 },
];

const patientChartData = [
  { year: "2025", patients: 30 },
  { year: "2024", patients: 80 },
  { year: "2023", patients: 40 },
  { year: "2022", patients: 70 },
  { year: "2021", patients: 50 },
];

const diseaseData = [
  { name: "Fever", value: 40 },
  { name: "Cold", value: 20 },
  { name: "Cough", value: 30 },
  { name: "Other", value: 10 },
];

const countryData = [
  { name: "USA", value: 40, color: "#3B82F6" },
  { name: "Germany", value: 49, color: "#EF4444" },
  { name: "France", value: 65, color: "#22C55E" },
  { name: "Other", value: 16, color: "#FACC15" },
];

const countryPieData = [
  { name: "Italy", value: 30289 },
  { name: "USA", value: 25988 },
  { name: "India", value: 45278 },
];

const patientsGroupData = [
  { label: "Cholesterol", count: 5 },
  { label: "Rheumatoid Arthritis", count: 4 },
  { label: "Asthma", count: 10 },
  { label: "Low Blood Pressure", count: 12 },
  { label: "Malaria", count: 25 },
  { label: "Hypertension", count: 12 },
  { label: "Diabetic", count: 7 },
  { label: "Dental Problem", count: 3 },
];

const recentCommentsData = [
  { doctor: "Dr. Ben Friedrich", text: "Lorem ipsum dolor sit amet, id quo eruditi consequat.", time: "2 hours ago" },
  { doctor: "Dr. Jürgen Krause", text: "Lorem ipsum dolor sit amet, id quo eruditi consequat.", time: "5 hours ago" },
  { doctor: "Dr. Julia Kaiser", text: "Lorem ipsum dolor sit amet, id quo eruditi consequat.", time: "10 hours ago" },
  { doctor: "Dr. Gisela von Schröder", text: "Lorem ipsum dolor sit amet, id quo eruditi consequat.", time: "1 day ago" },
];

const recentActivityData = [
  { text: "Lorem ipsum dolor sit amet conse ctetur which ascing elit users", time: "5 min ago" },
  { text: "Lorem ipsum dolor sit amet conse ctetur which ascing elit users", time: "15 min ago" },
  { text: "Lorem ipsum dolor sit amet conse ctetur which ascing elit users", time: "30 min ago" },
  { text: "Lorem ipsum dolor sit amet conse ctetur which ascing elit users", time: "1 hour ago" },
];

const COLORS = ["#003366", "#6EC531", "#00BFFF", "#FF6347"];

export default function Dashboard2() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Doctor Performance Chart */}
        <div className="col-span-2 bg-white rounded-2xl shadow-md p-5">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Doctor Performance
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={doctorData}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Doctor1" stroke="#003366" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Doctor2" stroke="#6EC531" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Doctor3" stroke="#00BFFF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Admit & Discharge Boxes */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-md p-5">
            <h3 className="text-md font-semibold text-gray-700 mb-3">
              Admit Patient
            </h3>
            <div className="space-y-1 text-gray-600 text-sm mb-2">
              <div className="flex justify-between"><span>Today</span><span>135</span></div>
              <div className="flex justify-between"><span>This Week</span><span>840</span></div>
              <div className="flex justify-between"><span>This Month</span><span>22,067</span></div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gray-600 h-2 rounded-full w-[60%]"></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5">
            <h3 className="text-md font-semibold text-gray-700 mb-3">
              Discharge Patient
            </h3>
            <div className="space-y-1 text-gray-600 text-sm mb-2">
              <div className="flex justify-between"><span>Today</span><span>135</span></div>
              <div className="flex justify-between"><span>This Week</span><span>840</span></div>
              <div className="flex justify-between"><span>This Month</span><span>22,067</span></div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-green-500 h-2 rounded-full w-[78%]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-2 gap-6">
        {/* Room Status */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-1">Room Status</h3>
          <p className="text-sm text-gray-500 mb-4">
            Room status for patients in the hospital
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={roomData} innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {roomData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center text-gray-700 font-medium">Room Status</div>
          <div className="flex justify-center gap-6 mt-2 text-sm">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[0] }}></span>
              Occupied
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[1] }}></span>
              Available
            </span>
          </div>
        </div>

        {/* Patient Chart */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-1">Patient Chart</h3>
          <p className="text-sm text-gray-500 mb-4">
            Number of patients visited the last 5 years in the hospital
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={patientChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="patients" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Diseases Chart */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-1">Diseases Chart</h3>
          <p className="text-sm text-gray-500 mb-4">
            Number of patients in one day
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={diseaseData} innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {diseaseData.map((entry, index) => (
                  <Cell key={`cell-d-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <ul className="text-sm text-gray-800 mt-2">
            {diseaseData.map((item, idx) => (
              <li key={idx} className="flex justify-between">
                <span>{item.name}</span>
                <span>{item.value} +32%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Report + Country Wise */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-2">Recent Report</h3>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">$1,17,28900</h2>
          <p className="text-green-600 font-medium mb-2">Total Income</p>
          <p className="text-gray-500 text-sm mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.</p>

          {countryData.map((c, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{c.name}</span>
                <span>{c.value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="h-2 rounded-full" style={{ width: `${c.value}%`, backgroundColor: c.color }}></div>
              </div>
            </div>
          ))}

          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={countryPieData} innerRadius={40} outerRadius={70} dataKey="value">
                {countryPieData.map((entry, idx) => (
                  <Cell key={`cell-c-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patients Group */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-3">Patients Group</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            {patientsGroupData.map((item, idx) => (
              <li key={idx} className="flex justify-between">
                <span>{item.label}</span>
                <span className="font-medium">{item.count} Patients</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Comments */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-3">Recent Comments</h3>
          <ul className="space-y-4">
            {recentCommentsData.map((c, idx) => (
              <li key={idx} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{c.doctor}</p>
                  <p className="text-sm text-gray-600">{c.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{c.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-md font-semibold mb-3">Recent Activity</h3>
          <ul className="space-y-4 text-sm text-gray-600">
            {recentActivityData.map((a, idx) => (
              <li key={idx}>
                <p>{a.text}</p>
                <p className="text-xs text-gray-400 mt-1">{a.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
