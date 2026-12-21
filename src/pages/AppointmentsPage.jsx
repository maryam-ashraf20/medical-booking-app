
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import useAppointmentsStore from "../stores/appointmentsStore";
import { getDoctors } from "../services/doctorsService";

function AppointmentsPage() {
  // Get data and functions from Zustand
  const appointments = useAppointmentsStore(
    (state) => state.appointments
  );

  const loading = useAppointmentsStore(
    (state) => state.loading
  );

  const error = useAppointmentsStore(
    (state) => state.error
  );

  const fetchAppointments = useAppointmentsStore(
    (state) => state.fetchAppointments
  );

  const removeAppointment = useAppointmentsStore(
    (state) => state.removeAppointment
  );

  // Doctors remain local state
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchAppointments();

    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        console.error("Failed to load doctors:", err);
      }
    };

    fetchDoctors();
  }, [fetchAppointments]);

  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(
      (doctor) => String(doctor.id) === String(doctorId)
    );

    return doctor ? doctor.name : "Unknown Doctor";
  };

  const handleDelete = async (appointmentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmed) return;

    try {
      await removeAppointment(appointmentId);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <p>Loading appointments...</p>;
  }

  if (error && appointments.length === 0) {
    return <p>{error}</p>;
  }

  return (
    <main className="appointments-page">
      <h1>My Appointments</h1>

      {error && <p className="error-message">{error}</p>}

      {appointments.length === 0 ? (
        <p>You don't have any appointments yet.</p>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <article
              className="appointment-card"
              key={appointment.id}
            >
              <h2>{getDoctorName(appointment.doctorId)}</h2>

              <p>
                <strong>Patient:</strong> {appointment.patientName}
              </p>

              <p>
                <strong>Email:</strong> {appointment.email}
              </p>

              <p>
                <strong>Phone:</strong> {appointment.phone}
              </p>

              <p>
                <strong>Date:</strong> {appointment.date}
              </p>

              <p>
                <strong>Time:</strong> {appointment.time}
              </p>

              <p>
                <strong>Status:</strong> {appointment.status}
              </p>

              {appointment.note && (
                <p>
                  <strong>Note:</strong> {appointment.note}
                </p>
              )}

              <Link to={`/appointments/${appointment.id}/edit`}>
                Edit Appointment
              </Link>

              <button
                type="button"
                onClick={() => handleDelete(appointment.id)}
              >
                Delete Appointment
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default AppointmentsPage;
