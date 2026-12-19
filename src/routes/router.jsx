
import {
  createBrowserRouter,
  Outlet,
} from "react-router-dom";

import DoctorsPage from "../pages/DoctorsPage";
import DoctorDetailsPage from "../pages/DoctorDetailsPage";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DoctorsPage />,
      },
      {
        path: "doctors/:id",
        element: <DoctorDetailsPage />,
      },
    ],
  },
]);

export default router;
