
import { useEffect, useState } from "react";

import { getDoctors } from "../services/doctorsService";
import DoctorCard from "../components/DoctorCard";

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search state
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Filter state
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  // Sorting state
  const [sortOrder, setSortOrder] = useState("default");

  // Fetch doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setError("");
        const data = await getDoctors();
        setDoctors(data);
      } catch {
        setError("Failed to load doctors");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim().toLowerCase());
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Get unique specialties
  const specialties = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

  // Search and Filter
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(debouncedSearch) ||
      doctor.specialty.toLowerCase().includes(debouncedSearch);

    const matchesSpecialty =
      selectedSpecialty === "All" ||
      doctor.specialty === selectedSpecialty;

    return matchesSearch && matchesSpecialty;
  });

  // Sorting
  const sortedDoctors = [...filteredDoctors].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    }

    if (sortOrder === "desc") {
      return b.name.localeCompare(a.name);
    }

    return 0;
  });

  if (loading) return <p>Loading doctors...</p>;

  if (error) return <p>{error}</p>;

  return (
    <main className="doctors-page">
      <h1>Find Your Doctor</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name or specialty..."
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

      {/* Sorting */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="sort-filter"
      >
        <option value="default">Default Order</option>
        <option value="asc">Name: A to Z</option>
        <option value="desc">Name: Z to A</option>
      </select>

      {/* Doctors Count */}
      <p className="doctors-count">
        Showing {sortedDoctors.length} of {doctors.length} doctors
      </p>

      {/* Doctors List */}
      <div className="doctors-grid">
        {sortedDoctors.length > 0 ? (
          sortedDoctors.map((doctor) => (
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
