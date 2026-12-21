
import { create } from "zustand";

import {
  getAppointments,
  deleteAppointment,
  createAppointment,
  updateAppointment,
} from "../services/appointmentsService";

const useAppointmentsStore = create((set) => ({
  // Global State
  appointments: [],
  loading: false,
  error: null,

  // Get all appointments
  fetchAppointments: async () => {
    try {
      set({ loading: true, error: null });

      const data = await getAppointments();

      set({
        appointments: data,
        loading: false,
      });
    } catch (error) {
      set({
        error: "Failed to load appointments.",
        loading: false,
      });

      throw error;
    }
  },

  // Add appointment
  addAppointment: async (appointmentData) => {
    try {
      set({ error: null });

      const newAppointment =
        await createAppointment(appointmentData);

      set((state) => ({
        appointments: [
          ...state.appointments,
          newAppointment,
        ],
      }));

      return newAppointment;
    } catch (error) {
      set({ error: "Failed to create appointment." });
      throw error;
    }
  },

  // Update appointment
  editAppointment: async (id, appointmentData) => {
    try {
      set({ error: null });

      const updatedAppointment =
        await updateAppointment(id, appointmentData);

      set((state) => ({
        appointments: state.appointments.map(
          (appointment) =>
            String(appointment.id) === String(id)
              ? updatedAppointment
              : appointment
        ),
      }));

      return updatedAppointment;
    } catch (error) {
      set({ error: "Failed to update appointment." });
      throw error;
    }
  },

  // Delete appointment
  removeAppointment: async (id) => {
    try {
      set({ error: null });

      await deleteAppointment(id);

      set((state) => ({
        appointments: state.appointments.filter(
          (appointment) =>
            String(appointment.id) !== String(id)
        ),
      }));
    } catch (error) {
      set({ error: "Failed to delete appointment." });
      throw error;
    }
  },
}));

export default useAppointmentsStore;
