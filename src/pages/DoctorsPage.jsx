
import { useEffect, useState } from "react";
import { getDoctors } from "../services/doctorsService";
import DoctorCard from "../components/DoctorCard";

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Filter state
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        setError("Failed to load doctors");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Get unique specialties
  const specialties = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

  // Search and Filter
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesSpecialty =
      selectedSpecialty === "All" ||
      doctor.specialty === selectedSpecialty;

    return matchesSearch && matchesSpecialty;
  });

  if (loading) return <p>Loading doctors...</p>;

  if (error) return <p>{error}</p>;

  return (
    <main className="doctors-page">
      <h1>Find Your Doctor</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by doctor name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Specialty Filter */}
      <select
        value={selectedSpecialty}
        onChange={(e) => setSelectedSpecialty(e.target.value)}
        className="specialty-filter"
      >
        {specialties.map((specialty) => (
          <option key={specialty} value={specialty}>
            {specialty}
          </option>
        ))}
      </select>

      {/* Doctors List */}
      <div className="doctors-grid">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))
        ) : (
          <p>No doctors found.</p>
        )}
      </div>
    </main>
  );
}

export default DoctorsPage;
