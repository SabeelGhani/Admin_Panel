import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, Search } from "lucide-react";
import { BLOODSTOCK } from "../config/constant";

const BloodStock = () => {
  const [bloodData, setBloodData] = useState([]);
  const [search, setSearch] = useState("");

  const getBloodStock = async () => {
    try {
      const response = await axios.get(BLOODSTOCK);
      setBloodData(response.data);
    } catch (error) {
      console.log("Error while fetching Blood Stock data:", error);
    }
  };

  useEffect(() => {
    getBloodStock();
  }, []);

  return (
    <div className="p-6">
      {/* Heading + Search Box */}
      <div className="flex justify-start items-center mb-4 gap-3 ">
        <h2 className="text-2xl font-semibold">Blood Stock</h2>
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
              <th className="p-3">Blood Product ID</th>
              <th className="p-3">Patient Name</th>
              <th className="p-3">Component Type</th>
              <th className="p-3">Quantity in Stock</th>
              <th className="p-3">Expiry Date</th>
              <th className="p-3">Storage Location</th>
              <th className="p-3">Amount Charged</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {bloodData.length > 0 ? (
              bloodData
                .filter((item) =>
                  item.patientName
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">
                      <input type="checkbox" className="mr-2" />
                      {item.bloodProductId}
                    </td>
                    <td className="p-3">{item.patientName}</td>
                    <td className="p-3">{item.componentType}</td>
                    <td className="p-3">{item.quantityInStock}</td>
                    <td className="p-3">{item.expiryDate}</td>
                    <td className="p-3">{item.storageLocation}</td>
                    <td className="p-3">${item.amountCharged}</td>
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
                <td colSpan="8" className="text-center py-4 text-gray-500">
                  No blood stock data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BloodStock;
