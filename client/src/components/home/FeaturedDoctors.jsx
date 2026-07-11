const doctors = [
  {
    name: "Dr. Sarah Khan",
    speciality: "Cardiologist",
  },
  {
    name: "Dr. Ali Ahmed",
    speciality: "Neurologist",
  },
  {
    name: "Dr. Ayesha Malik",
    speciality: "Pediatrician",
  },
];

function FeaturedDoctors() {
  return (
    <section className="doctors">
      <h2>Featured Doctors</h2>

      <div className="doctor-grid">
        {doctors.map((doctor, index) => (
          <div className="card" key={index}>
            <h3>{doctor.name}</h3>
            <p>{doctor.speciality}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedDoctors;