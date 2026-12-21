
import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <img src={doctor.image} alt={doctor.name} />

      <div className="doctor-info">
        <h3>{doctor.name}</h3>

        <p>{doctor.specialty}</p>

        <p>{doctor.description}</p>

        <Link to={`/doctors/${doctor.id}`}>
          View Details
        </Link>

        <Link to={`/book-appointment?doctorId=${doctor.id}`}>
          Book Appointment
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;
