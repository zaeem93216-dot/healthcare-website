import { useState } from "react";
import doctorsData from "../../data/doctorsData";
import DoctorCard from "../../components/Doctors/DoctorCard";

function DoctorsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const specializations = [
    "All",
    ...new Set(doctorsData.map((doc) => doc.specialization)),
  ];

  let filteredDoctors = doctorsData.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesSpecialization =
      selectedSpecialization === "All" ||
      doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  if (sortBy === "rating") {
    filteredDoctors = [...filteredDoctors].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "experience") {
    filteredDoctors = [...filteredDoctors].sort(
      (a, b) => parseInt(b.experience) - parseInt(a.experience)
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Our Doctors
      </h1>

      {/* Search + Filter + Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10 max-w-3xl mx-auto">
        <input
          type="text"
          placeholder="Search doctor by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <select
          value={selectedSpecialization}
          onChange={(e) => setSelectedSpecialization(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {specializations.map((spec) => (
            <option key={spec} value={spec}>
              {spec}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="default">Sort By</option>
          <option value="rating">Highest Rating</option>
          <option value="experience">Most Experience</option>
        </select>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No doctors found matching your search.
        </p>
      )}
    </div>
  );
}

export default DoctorsList;