
import { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";

import { useForm, useWatch } from "react-hook-form";
import { getDoctors } from "../services/doctorsService";
import useAppointmentsStore from "../stores/appointmentsStore";

function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [bookingError, setBookingError] = useState("");

  const appointments = useAppointmentsStore(
    (state) => state.appointments
  );

  const fetchAppointments = useAppointmentsStore(
    (state) => state.fetchAppointments
  );

  const addAppointment = useAppointmentsStore(
    (state) => state.addAppointment
  );
  const [today] = useState(() =>
  new Date().toLocaleDateString("en-CA")
);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      patientName: "",
      email: "",
      phone: "",
      doctorId: searchParams.get("doctorId") || "",
      date: "",
      time: "",
      note: "",
    },
  });

  // Watch selected doctor and date
  const selectedDoctorId = useWatch({
  control,
  name: "doctorId",
  });

  const selectedDate = useWatch({
    control,
    name: "date",
  });
  // Find selected doctor
  const selectedDoctor = doctors.find(
    (doctor) =>
      String(doctor.id) === String(selectedDoctorId)
  );

  // Get selected weekday
  const selectedDay = selectedDate
    ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
        "en-US",
        { weekday: "long" }
      )
    : "";

  // Check doctor's working day
  const isWorkingDay =
    selectedDoctor &&
    selectedDoctor.workingDays.includes(selectedDay);

  // Get slots that are not booked
  const availableSlots =
    selectedDoctor && isWorkingDay
      ? selectedDoctor.availableSlots.filter((slot) => {
          return !appointments.some(
            (appointment) =>
              String(appointment.doctorId) ===
                String(selectedDoctorId) &&
              appointment.date === selectedDate &&
              appointment.time === slot
          );
        })
      : [];

  // Load doctors and appointments
  useEffect(() => {
    const loadData = async () => {
      try {
        const doctorsData = await getDoctors();
        setDoctors(doctorsData);

        await fetchAppointments();
      } catch (error) {
        console.error("Failed to load booking data:", error);
        setBookingError("Failed to load booking information.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [fetchAppointments]);

  // Handle form submission
  const onSubmit = async (data) => {
    setBookingError("");
    setSuccess("");

    const doctor = doctors.find(
      (item) => String(item.id) === String(data.doctorId)
    );

    if (!doctor) {
      setBookingError("Please select a valid doctor.");
      return;
    }

    // Validate date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const bookingDate = new Date(`${data.date}T00:00:00`);

    if (bookingDate < today) {
      setBookingError("You cannot book an appointment in the past.");
      return;
    }

    // Validate working day
    const bookingDay = bookingDate.toLocaleDateString(
      "en-US",
      { weekday: "long" }
    );

    if (!doctor.workingDays.includes(bookingDay)) {
      setBookingError(
        "The doctor is not available on this day."
      );
      return;
    }

    // Validate available slot
    if (!doctor.availableSlots.includes(data.time)) {
      setBookingError("Please select a valid time slot.");
      return;
    }

    // Prevent double booking
    const isAlreadyBooked = appointments.some(
      (appointment) =>
        String(appointment.doctorId) === String(data.doctorId) &&
        appointment.date === data.date &&
        appointment.time === data.time
    );

    if (isAlreadyBooked) {
      setBookingError(
        "This time slot is already booked. Please choose another time."
      );
      return;
    }

    try {
      await addAppointment({
        ...data,
        status: "Pending",
      });

      setSuccess("Appointment booked successfully!");

      setTimeout(() => {
        navigate("/appointments");
      }, 1500);
    } catch (error) {
      console.error("Booking failed:", error);
      setBookingError("Failed to book appointment. Please try again.");
    }
  };

  if (loading) {
    return <p>Loading booking information...</p>;
  }

  return (
    <main className="booking-page">
      <h1>Book an Appointment</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Patient Name</label>
          <input
            type="text"
            {...register("patientName", {
              required: "Patient name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
            })}
          />
          {errors.patientName && (
            <p className="error-message">
              {errors.patientName.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Please enter a valid email",
              },
            })}
          />
          {errors.email && (
            <p className="error-message">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            {...register("phone", {
              required: "Phone number is required",
              minLength: {
                value: 10,
                message: "Phone must be at least 10 digits",
              },
            })}
          />
          {errors.phone && (
            <p className="error-message">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Select Doctor</label>

          <select
            {...register("doctorId", {
              required: "Please select a doctor",
            })}
            onChange={(event) => {
              setValue("doctorId", event.target.value);
              setValue("time", "");
            }}
          >
            <option value="">Choose a doctor</option>

            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name} - {doctor.specialty}
              </option>
            ))}
          </select>

          {errors.doctorId && (
            <p className="error-message">
              {errors.doctorId.message}
            </p>
          )}
        </div>

        {selectedDoctor && (
          <div className="availability-info">
            <h3>Doctor Availability</h3>

            <p>
              <strong>Working Days:</strong>{" "}
              {selectedDoctor.workingDays.join(", ")}
            </p>

            <p>
              <strong>Available Slots:</strong>{" "}
              {selectedDoctor.availableSlots.join(", ")}
            </p>
          </div>
        )}

        <div className="form-group">
          <label>Select Date</label>

          <input
            type="date"
            min={today}
            {...register("date", {
              required: "Please select a date",
            })}
            onChange={(event) => {
              setValue("date", event.target.value);
              setValue("time", "");
            }}
          />

          {errors.date && (
            <p className="error-message">
              {errors.date.message}
            </p>
          )}
        </div>

        {selectedDate && selectedDoctor && (
          <div className="availability-message">
            {isWorkingDay ? (
              <p>Doctor is available on {selectedDay}.</p>
            ) : (
              <p className="error-message">
                Doctor does not work on {selectedDay}.
                Please choose another date.
              </p>
            )}
          </div>
        )}

        <div className="form-group">
          <label>Select Time</label>

          <select
            {...register("time", {
              required: "Please select an available time",
            })}
            disabled={
              !selectedDoctor ||
              !selectedDate ||
              !isWorkingDay
            }
          >
            <option value="">Choose a time slot</option>

            {availableSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>

          {errors.time && (
            <p className="error-message">
              {errors.time.message}
            </p>
          )}

          {selectedDate &&
            selectedDoctor &&
            isWorkingDay &&
            availableSlots.length === 0 && (
              <p className="error-message">
                No available slots for this date.
                Please choose another date.
              </p>
            )}
        </div>

        <div className="form-group">
          <label>Additional Note</label>

          <textarea
            {...register("note")}
            placeholder="Any additional information..."
          />
        </div>

        {bookingError && (
          <p className="error-message">{bookingError}</p>
        )}

        {success && (
          <p className="success-message">{success}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Booking..." : "Confirm Booking"}
        </button>
      </form>

      <Link to="/appointments">
        View My Appointments
      </Link>
    </main>
  );
}

export default BookAppointmentPage;
