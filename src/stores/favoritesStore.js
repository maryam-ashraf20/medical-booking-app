
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favoriteDoctorIds: [],

      toggleFavorite: (doctorId) => {
        const isFavorite = get().favoriteDoctorIds.includes(doctorId);

        set((state) => ({
          favoriteDoctorIds: isFavorite
            ? state.favoriteDoctorIds.filter((id) => id !== doctorId)
            : [...state.favoriteDoctorIds, doctorId],
        }));
      },

      isFavorite: (doctorId) => {
        return get().favoriteDoctorIds.includes(doctorId);
      },

      clearFavorites: () => {
        set({ favoriteDoctorIds: [] });
      },
    }),
    {
      name: "favorite-doctors",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        favoriteDoctorIds: state.favoriteDoctorIds,
      }),
    }
  )
);

export default useFavoritesStore;
