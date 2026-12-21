import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ThemeSync from "./ThemeSync";

function MainLayout() {
  return (
    <>
      <ThemeSync />
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;