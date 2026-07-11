const services = [
  "General Checkup",
  "Emergency Care",
  "Laboratory",
  "Pharmacy",
  "Pediatrics",
  "Cardiology",
];

function Services() {
  return (
    <section className="services">
      <h2>Our Services</h2>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="card" key={index}>
            <h3>{service}</h3>
            <p>
              High-quality healthcare services delivered by experienced
              professionals.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;