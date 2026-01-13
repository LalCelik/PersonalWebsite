import { Link } from "react-router-dom";
import "@fontsource/poppins";
import "@fontsource/poppins/600.css";
import "../styles/NavBar.css";

export default function NavBar() {
  const sections = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/experience", label: "Experience" },
    { path: "/projects", label: "Projects" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Lal Celikbilek
        </Link>

        <nav className="navbar-links">
          {sections.map((s) => (
            <Link key={s.path} to={s.path}>
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
