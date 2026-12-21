
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";

import {
  getAppointmentById,
} from "../services/appointmentsService";

import { getDoctors } from "../services/doctorsService";

import useAppointmentsStore from "../stores/appointmentsStore";

function EditAppointmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingError, setBookingError] = useState("");
  const [success, setSuccess] = useState("");

  const appointments = useAppointmentsStore(
    (state) => state.appointments
  );

  const fetchAppointments = useAppointmentsStore(
    (state) => state.fetchAppointments
  );

  const editAppointment = useAppointmentsStore(
    (state) => state.editAppointment
  );
  const [today] = useState(() =>
  new Date().toLocaleDateString("en-CA")
    );

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const selectedDoctorId = useWatch({
  control,
  name: "doctorId",
    });

    const selectedDate = useWatch({
    control,
    name: "date",
    });

  const selectedDoctor = doctors.find(
    (doctor) =>
      String(doctor.id) === String(selectedDoctorId)
  );

  const selectedDay = selectedDate
    ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
        "en-US",
        { weekday: "long" }
      )
    : "";

  const isWorkingDay =
    selectedDoctor &&
    selectedDoctor.workingDays.includes(selectedDay);

  // Get available slots and exclude current appointment
  const availableSlots =
    selectedDoctor && isWorkingDay
      ? selectedDoctor.availableSlots.filter((slot) => {
          return !appointments.some(
            (item) =>
              String(item.id) !== String(id) &&
              String(item.doctorId) === String(selectedDoctorId) &&
              item.date === selectedDate &&
              item.time === slot
          );
        })
      : [];

  // Load appointment and doctors
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setBookingError("");

        const [appointmentData, doctorsData] = await Promise.all([
          getAppointmentById(id),
          getDoctors(),
        ]);

        setAppointment(appointmentData);
        setDoctors(doctorsData);

        await fetchAppointments();

        reset({
          patientName: appointmentData.patientName,
          email: appointmentData.email,
          phone: appointmentData.phone,
          doctorId: String(appointmentData.doctorId),
          date: appointmentData.date,
          time: appointmentData.time,
          note: appointmentData.note || "",
        });
      } catch (error) {
        console.error("Failed to load appointment:", error);
        setBookingError("Appointment not found or failed to load.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, fetchAppointments, reset]);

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
      setBookingError("You cannot select a date in the past.");
      return;
    }

    // Validate working day
    const bookingDay = bookingDate.toLocaleDateString(
      "en-US",
      { weekday: "long" }
    );

    if (!doctor.workingDays.includes(bookingDay)) {
      setBookingError("The doctor is not available on this day.");
      return;
    }

    // Validate available slot
    if (!doctor.availableSlots.includes(data.time)) {
      setBookingError("Please select a valid time slot.");
      return;
    }

    // Check conflicts, excluding current appointment
    const isAlreadyBooked = appointments.some(
      (item) =>
        String(item.id) !== String(id) &&
        String(item.doctorId) === String(data.doctorId) &&
        item.date === data.date &&
        item.time === data.time
    );

    if (isAlreadyBooked) {
      setBookingError(
        "This time slot is already booked. Please choose another time."
      );
      return;
    }

    try {
      await editAppointment(id, {
        ...data,
        status: appointment.status,
      });

      setSuccess("Appointment updated successfully!");

      setTimeout(() => {
        navigate("/appointments");
      }, 1500);
    } catch (error) {
      console.error("Failed to update appointment:", error);
      setBookingError("Failed to update appointment.");
    }
  };

  if (loading) {
    return <p>Loading appointment...</p>;
  }

  if (!appointment) {
    return (
      <main className="booking-page">
        <p>{bookingError || "Appointment not found."}</p>
        <Link to="/appointments">Back to Appointments</Link>
      </main>
    );
  }

  return (
    <main className="booking-page">
      <h1>Edit Appointment</h1>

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
          {isSubmitting ? "Updating..." : "Update Appointment"}
        </button>
      </form>

      <Link to="/appointments">
        Back to Appointments
      </Link>
    </main>
  );
}

export default EditAppointmentPage;
