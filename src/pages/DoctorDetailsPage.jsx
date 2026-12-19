
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getDoctorById } from "../services/doctorsService";

function DoctorDetailsPage() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDoctorById(id);
        setDoctor(data);
      } catch (err) {
        setError("Doctor not found or something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  if (loading) {
    return <p>Loading doctor details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="doctor-details">
      <Link to="/">← Back to Doctors</Link>

      <div className="doctor-details-card">
        <img src={doctor.image} alt={doctor.name} />

        <div>
          <h1>{doctor.name}</h1>

          <h3>{doctor.specialty}</h3>

          <p>{doctor.description}</p>

          <h3>Working Days</h3>

          <ul>
            {doctor.workingDays.map((day) => (
              <li key={day}>{day}</li>
            ))}
          </ul>

          <h3>Available Slots</h3>

          <ul>
            {doctor.availableSlots.map((slot) => (
              <li key={slot}>{slot}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

export default DoctorDetailsPage;
