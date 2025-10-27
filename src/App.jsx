import { Routes, Route } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import Dashboard1 from "./pages/Dashboard1";
import Dashboard2 from "./pages/Dashboard2";
import AllDoctors from "./pages/AllDoctors";
import RoomAllotment from "./pages/RoomAllotment";
import BloodStock from "./pages/BloodStock";
import DepartmentsList from "./pages/DepartmentsList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route path="dashboard1" element={<Dashboard1 />} />
        <Route path="dashboard2" element={<Dashboard2 />} />
        <Route path="alldoctors" element={<AllDoctors />} />
        <Route path="roomallotment" element={<RoomAllotment />} />
        <Route path="bloodstock" element={<BloodStock />} />
        <Route path="departmentslist" element={<DepartmentsList />} />
      </Route>
    </Routes>
  );
}

export default App;
