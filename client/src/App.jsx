import { Routes, Route } from "react-router-dom";
import DoctorsList from "./pages/Doctors/DoctorsList";
import DoctorDetails from "./pages/Doctors/DoctorDetails";

function App() {
  return (
    <Routes>
      <Route path="/doctors" element={<DoctorsList />} />
      <Route path="/doctors/:id" element={<DoctorDetails />} />
    </Routes>
  );
}

export default App;