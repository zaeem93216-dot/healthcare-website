import { useParams, Link } from "react-router-dom";
import doctorsData from "../../data/doctorsData";

function DoctorDetails() {
  const { id } = useParams();
  const doctor = doctorsData.find((doc) => doc.id === parseInt(id));

  if (!doctor) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Doctor not found.</p>
        <Link to="/doctors" className="text-purple-600 underline mt-4 inline-block">
          Back to Doctors List
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link
        to="/doctors"
        className="inline-flex items-center gap-1 text-gray-600 text-sm mb-6 hover:text-purple-600 transition-colors"
      >
        <span>←</span> Back to Doctors
      </Link>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-400 h-24 sm:h-28"></div>

        <div className="px-6 sm:px-10 pb-10">
          <div className="flex flex-col md:flex-row gap-8 -mt-14">
            {/* Left: Image + Basic Info */}
            <div className="flex flex-col items-center text-center md:w-1/3">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md mb-4"
              />
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                {doctor.name}
              </h1>
              <p className="text-purple-600 font-medium mt-1">
                {doctor.specialization}
              </p>

              <div className="flex items-center gap-1 mt-2 bg-yellow-50 px-3 py-1 rounded-full">
                <span className="text-yellow-500">★</span>
                <span className="text-gray-700 text-sm font-medium">
                  {doctor.rating}
                </span>
              </div>

              <span className="mt-3 text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                {doctor.availability}
              </span>

              <button className="mt-6 w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 shadow-sm hover:shadow-md transition-all">
                Book Appointment
              </button>
            </div>

            {/* Right: Details */}
            <div className="md:w-2/3 md:pt-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <h2 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-1">
                    Qualification
                  </h2>
                  <p className="text-gray-800 font-medium">{doctor.qualification}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <h2 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-1">
                    Experience
                  </h2>
                  <p className="text-gray-800 font-medium">{doctor.experience}</p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">About</h2>
                <p className="text-gray-600 leading-relaxed">{doctor.bio}</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Patient Reviews
                </h2>
                <div className="space-y-3">
                  {doctor.reviews.map((review, index) => (
                    <div
                      key={index}
                      className="border border-gray-100 rounded-xl p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-medium text-gray-800">
                          {review.patient}
                        </span>
                        <span className="flex items-center gap-1 text-sm bg-white px-2 py-0.5 rounded-full border border-gray-200">
                          <span className="text-yellow-500">★</span>
                          <span className="text-gray-700">{review.rating}</span>
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorDetails;