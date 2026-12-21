
import { useEffect, useRef, useState } from "react";

import useAppointmentsStore from "../stores/appointmentsStore";

const DEFAULT_PROFILE = {
  name: "Mariam Ashraf",
  email: "mariam@example.com",
  phone: "01012345678",
};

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

  // Load saved profile from localStorage
  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = localStorage.getItem("userProfile");

      return savedProfile
        ? { ...DEFAULT_PROFILE, ...JSON.parse(savedProfile) }
        : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Local State
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Fetch appointments when the page loads
  useEffect(() => {
    fetchAppointments().catch(() => {});
  }, [fetchAppointments]);

  // Update profile
  const handleSubmit = (event) => {
    event.preventDefault();

    const updatedProfile = {
      name: nameRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      phone: phoneRef.current.value.trim(),
    };

    if (
      !updatedProfile.name ||
      !updatedProfile.email ||
      !updatedProfile.phone
    ) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    try {
      localStorage.setItem(
        "userProfile",
        JSON.stringify(updatedProfile)
      );

      setProfile(updatedProfile);
      setSuccess("Profile updated successfully!");
      setError("");
    } catch {
      setError("Failed to save profile. Please try again.");
      setSuccess("");
    }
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

        {error && (
          <p className="error-message">{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="profile-name">Full Name</label>

            <input
              id="profile-name"
              type="text"
              defaultValue={profile.name}
              ref={nameRef}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-email">Email Address</label>

            <input
              id="profile-email"
              type="email"
              defaultValue={profile.email}
              ref={emailRef}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-phone">Phone Number</label>

            <input
              id="profile-phone"
              type="tel"
              defaultValue={profile.phone}
              ref={phoneRef}
              required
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
