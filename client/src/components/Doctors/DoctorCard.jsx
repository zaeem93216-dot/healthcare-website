import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <Link
      to={`/doctors/${doctor.id}`}
      className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 ease-out p-5 flex flex-col items-center text-center border border-gray-100 hover:-translate-y-2 hover:border-purple-200 cursor-pointer"
    >
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-purple-100"
      />
      <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
      <p className="text-purple-600 text-sm font-medium mt-1">
        {doctor.specialization}
      </p>
      <p className="text-gray-500 text-sm mt-1">{doctor.experience} Experience</p>

      <div className="flex items-center gap-1 mt-2">
        <span className="text-yellow-500">★</span>
        <span className="text-sm text-gray-700">{doctor.rating}</span>
      </div>

      <span className="mt-2 text-xs px-3 py-1 rounded-full bg-green-100 text-green-700">
        {doctor.availability}
      </span>

      <span className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">
        Book Appointment
      </span>
    </Link>
  );
}

export default DoctorCard;