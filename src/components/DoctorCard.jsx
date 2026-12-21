
import { Link } from "react-router-dom";
import useFavoritesStore from "../stores/favoritesStore";

function DoctorCard({ doctor }) {
  const isFavorite = useFavoritesStore((state) =>
    state.favoriteDoctorIds.includes(doctor.id)
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  return (
    <div className="doctor-card">
      <img src={doctor.image} alt={doctor.name} />

      <div className="doctor-info">
        <button
          type="button"
          className={`favorite-button ${isFavorite ? "active" : ""}`}
          onClick={() => toggleFavorite(doctor.id)}
          aria-label={
            isFavorite
              ? `Remove ${doctor.name} from favorites`
              : `Add ${doctor.name} to favorites`
          }
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>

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
