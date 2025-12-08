// src/components/NavBar.tsx
import "@fontsource/poppins";
import "@fontsource/poppins/600.css";
import "../styles/NavBar.css";

type Page = "home" | "about" | "projects" | "contact";

interface NavBarProps {
  onPageChange: (page: Page) => void;
}

export default function NavBar({ onPageChange }: NavBarProps) {
  const pages: Page[] = ["home", "about", "projects", "contact"];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Lal Celikbilek</div>
        <nav className="navbar-links">
          {pages.map((page) => (
            <button key={page} onClick={() => onPageChange(page)}>
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
