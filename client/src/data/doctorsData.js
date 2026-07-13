const firstNames = [
  "Ayesha", "Bilal", "Sana", "Ahmed", "Hina", "Usman", "Fatima", "Zain",
  "Mariam", "Hassan", "Sara", "Omar", "Aisha", "Faisal", "Nida", "Kamran",
  "Rabia", "Adeel", "Iqra", "Waqas", "Amna", "Tariq", "Zoya", "Salman",
  "Noor", "Imran", "Hira", "Danish", "Saba", "Junaid",
];

const lastNames = [
  "Khan", "Ahmed", "Malik", "Raza", "Butt", "Farooq", "Iqbal", "Sheikh",
  "Chaudhry", "Hussain", "Abbasi", "Qureshi", "Baig", "Awan", "Javed",
];

const specializationsList = [
  "Cardiologist", "Dermatologist", "Pediatrician", "Neurologist",
  "Orthopedic Surgeon", "Gynecologist", "ENT Specialist", "Psychiatrist",
  "General Physician", "Dentist", "Ophthalmologist", "Urologist",
];

const qualificationsMap = {
  Cardiologist: "MBBS, FCPS (Cardiology)",
  Dermatologist: "MBBS, DDS (Dermatology)",
  Pediatrician: "MBBS, FCPS (Pediatrics)",
  Neurologist: "MBBS, FCPS (Neurology)",
  "Orthopedic Surgeon": "MBBS, MS (Orthopedics)",
  Gynecologist: "MBBS, FCPS (Gynecology)",
  "ENT Specialist": "MBBS, FCPS (ENT)",
  Psychiatrist: "MBBS, FCPS (Psychiatry)",
  "General Physician": "MBBS, MRCGP",
  Dentist: "BDS, RDS",
  Ophthalmologist: "MBBS, FCPS (Ophthalmology)",
  Urologist: "MBBS, FCPS (Urology)",
};

const bios = [
  "brings a patient-first approach with a focus on preventive care and clear communication.",
  "is known for accurate diagnosis and personalized treatment plans for every patient.",
  "has extensive experience handling both routine checkups and complex cases.",
  "combines modern techniques with compassionate care for the best patient outcomes.",
  "is highly regarded for gentle, thorough consultations and follow-up care.",
];

const reviewComments = [
  { comment: "Very professional and caring doctor.", rating: 5 },
  { comment: "Explained everything clearly, highly recommend.", rating: 4.5 },
  { comment: "Great results after treatment.", rating: 4.5 },
  { comment: "Friendly staff and quick appointments.", rating: 4 },
  { comment: "Best doctor I've visited in years.", rating: 5 },
  { comment: "Patient and understanding, answered all my questions.", rating: 4.5 },
];

const doctorsData = firstNames.map((firstName, index) => {
  const lastName = lastNames[index % lastNames.length];
  const specialization = specializationsList[index % specializationsList.length];
  const experienceYears = 3 + (index % 15);
  const rating = (4 + ((index % 10) / 10)).toFixed(1);
  const fullName = `Dr. ${firstName} ${lastName}`;

  return {
    id: index + 1,
    name: fullName,
    specialization,
    experience: `${experienceYears} Years`,
    rating: parseFloat(rating),
    image: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=aa3bff&color=fff&size=200`,
    availability: index % 3 === 0 ? "Available Today" : index % 3 === 1 ? "Available Tomorrow" : "Available This Week",
    qualification: qualificationsMap[specialization],
    bio: `${fullName} ${bios[index % bios.length]}`,
    reviews: [
      { patient: `${firstNames[(index + 3) % firstNames.length]} ${lastNames[(index + 3) % lastNames.length][0]}.`, ...reviewComments[index % reviewComments.length] },
      { patient: `${firstNames[(index + 7) % firstNames.length]} ${lastNames[(index + 7) % lastNames.length][0]}.`, ...reviewComments[(index + 2) % reviewComments.length] },
    ],
  };
});

export default doctorsData;