
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import useAppointmentsStore from "../stores/appointmentsStore";
import { getDoctors } from "../services/doctorsService";

function AppointmentsPage() {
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

  const [doctors, setDoctors] = useState([]);
  const [doctorsError, setDoctorsError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState("");

  useEffect(() => {
    fetchAppointments().catch(() => {});

    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch {
        setDoctorsError("Failed to load doctor information.");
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
      setDeleteError("");
      setDeleteSuccess("");

      await removeAppointment(appointmentId);

      setDeleteSuccess("Appointment deleted successfully!");
    } catch {
      setDeleteError(
        "Failed to delete appointment. Please try again."
      );
    }
  };

  if (loading) {
    return (
      <main className="appointments-page">
        <h1>My Appointments</h1>
        <p>Loading appointments...</p>
      </main>
    );
  }

  if (error && appointments.length === 0) {
    return (
      <main className="appointments-page">
        <h1>My Appointments</h1>

        <p className="error-message">{error}</p>

        <button
          type="button"
          onClick={() => fetchAppointments().catch(() => {})}
        >
          Try Again
        </button>
      </main>
    );
  }

  return (
    <main className="appointments-page">
      <h1>My Appointments</h1>

      {deleteSuccess && (
        <p className="success-message">{deleteSuccess}</p>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {deleteError && (
        <p className="error-message">{deleteError}</p>
      )}

      {doctorsError && (
        <p className="error-message">{doctorsError}</p>
      )}

      {appointments.length === 0 ? (
        <div className="empty-state">
          <p>You don't have any appointments yet.</p>

          <Link to="/">
            Find a Doctor
          </Link>
        </div>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <article
              className="appointment-card"
              key={appointment.id}
            >
              <h2>
                {getDoctorName(appointment.doctorId)}
              </h2>

              <p>
                <strong>Patient:</strong>{" "}
                {appointment.patientName}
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

              <Link
                to={`/appointments/${appointment.id}/edit`}
              >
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
