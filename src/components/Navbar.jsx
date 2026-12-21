
import { Link } from "react-router-dom";

function Navbar() {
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
      </div>
    </nav>
  );
}

export default Navbar;
