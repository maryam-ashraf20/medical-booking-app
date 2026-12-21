
import { useEffect, useRef, useState } from "react";

import useAppointmentsStore from "../stores/appointmentsStore";

function ProfilePage() {
  // Global State from Zustand
  const appointments = useAppointmentsStore(
    (state) => state.appointments
  );

  const loading = useAppointmentsStore(
    (state) => state.loading
  );

  const fetchAppointments = useAppointmentsStore(
    (state) => state.fetchAppointments
  );

  // Uncontrolled Inputs
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  // Local State
  const [profile, setProfile] = useState({
    name: "Mariam Ashraf",
    email: "mariam@example.com",
    phone: "01012345678",
  });

  const [success, setSuccess] = useState("");

  // Fetch appointments when the page loads
  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Update profile
  const handleSubmit = (event) => {
    event.preventDefault();

    const updatedProfile = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      phone: phoneRef.current.value,
    };

    setProfile(updatedProfile);
    setSuccess("Profile updated successfully!");
  };

  return (
    <main className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>

        <h1>My Profile</h1>
        <p>Manage your personal information</p>
      </div>

      <section className="profile-card">
        <h2>Personal Information</h2>

        {success && (
          <p className="success-message">{success}</p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              defaultValue={profile.name}
              ref={nameRef}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              defaultValue={profile.email}
              ref={emailRef}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              defaultValue={profile.phone}
              ref={phoneRef}
            />
          </div>

          <button type="submit">
            Save Profile
          </button>
        </form>
      </section>

      <section className="profile-stats">
        <h2>My Activity</h2>

        {loading ? (
          <p>Loading statistics...</p>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{appointments.length}</h3>
              <p>Total Appointments</p>
            </div>

            <div className="stat-card">
              <h3>
                {
                  appointments.filter(
                    (appointment) =>
                      appointment.status === "Pending"
                  ).length
                }
              </h3>
              <p>Pending Appointments</p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;
