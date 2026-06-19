import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">
        <span className="navbar-brand fw-bold text-purple">
          <i className="bi bi-music-note-beamed me-2"></i>
          Music Playlist
        </span>

        <div className="d-flex align-items-center gap-3">
          <Link className="nav-link text-white" to="/dashboard">
            Dashboard
          </Link>

          <Link className="nav-link text-white" to="/playlist">
            Playlist
          </Link>

          <Link className="nav-link text-white" to="/favorites">
            Favorites
          </Link>

          <Link className="nav-link text-white" to="/profile">
            Profile
          </Link>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;