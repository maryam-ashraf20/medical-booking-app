
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DoctorCard from "../components/DoctorCard";
import { getDoctors } from "../services/doctorsService";
import useFavoritesStore from "../stores/favoritesStore";

function FavoritesPage() {
  const favoriteDoctorIds = useFavoritesStore(
    (state) => state.favoriteDoctorIds
  );

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setError("");

        const response = await getDoctors();
        setDoctors(response);
      } catch {
        setError("Failed to load favorite doctors. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  const favoriteDoctors = doctors.filter((doctor) =>
    favoriteDoctorIds.includes(doctor.id)
  );

  if (loading) {
    return (
      <div className="page-container favorites-page">
        <div className="favorites-loading">
          <p>Loading your favorite doctors...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container favorites-page">
        <div className="favorites-error">
          <h2>Something went wrong</h2>
          <p className="error-message">{error}</p>
          <Link to="/" className="favorites-browse-btn">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container favorites-page">
      <div className="favorites-header">
        <div>
          <span className="favorites-subtitle">YOUR PERSONAL COLLECTION</span>
          <h1>My Favorite Doctors</h1>
          <p>
            Keep track of the doctors you trust and find them whenever you
            need.
          </p>
        </div>

        <div className="favorites-count">
          <span>{favoriteDoctors.length}</span>
          <p>
            {favoriteDoctors.length === 1 ? "Favorite Doctor" : "Favorite Doctors"}
          </p>
        </div>
      </div>

      {favoriteDoctors.length === 0 ? (
        <div className="favorites-empty">
          <div className="favorites-empty-icon">♡</div>
          <h2>No Favorite Doctors Yet</h2>
          <p>
            You haven't added any doctors to your favorites.
            Explore our doctors and save the ones you like.
          </p>
          <Link to="/" className="favorites-browse-btn">
            Browse Doctors
          </Link>
        </div>
      ) : (
        <>
          <div className="favorites-section-heading">
            <h2>Your Saved Doctors</h2>
            <span>{favoriteDoctors.length} saved</span>
          </div>

          <div className="doctors-grid">
            {favoriteDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FavoritesPage;
