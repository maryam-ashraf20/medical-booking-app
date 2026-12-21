import { Link } from "react-router-dom";
import useThemeStore from "../stores/themeStore";

function Navbar() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        MediCare
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/appointments">My Appointments</Link>
        <Link to="/favorites">My Favorites</Link>
        <Link to="/profile">Profile</Link>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;