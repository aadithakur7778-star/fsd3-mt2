import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="4"
                width="18"
                height="16"
                rx="3"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M7 9.5h10M7 14h6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="brand-text">
            <span className="brand-title">CampusCare</span>
            <span className="brand-subtitle">Facility Complaint Portal</span>
          </div>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/submit" className={linkClass}>
            Submit Complaint
          </NavLink>
          <NavLink to="/complaints" className={linkClass}>
            All Complaints
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
