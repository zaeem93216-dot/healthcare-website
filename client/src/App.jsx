import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DoctorsList from "./pages/Doctors/DoctorsList";
import DoctorDetails from "./pages/Doctors/DoctorDetails";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<DoctorsList />} />
        <Route path="/doctors/:id" element={<DoctorDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;