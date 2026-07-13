import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DoctorsList from "./pages/Doctors/DoctorsList";
import DoctorDetails from "./pages/Doctors/DoctorDetails";

import ContactUs from "./components/ContactUs";
import BlogList from "./components/BlogList";
import IndividualBlog from "./components/IndividualBlog";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/doctors" element={<DoctorsList />} />
      <Route path="/doctors/:id" element={<DoctorDetails />} />

      <Route path="/contact" element={<ContactUs />} />
      <Route path="/blog" element={<BlogList />} />
<Route
  path="/blog/article"
  element={<IndividualBlog onBack={() => window.history.back()} />}
/>    </Routes>
  );
}

export default App;