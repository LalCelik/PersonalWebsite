// src/App.tsx
import { useState } from "react";

type Page = "home" | "about" | "projects" | "contact";

function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("projects")}>Projects</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </nav>
      </header>

      <main className="main">
        {page === "home" && (
          <section>
            <h1>Hi, I’m [Your Name]</h1>
            <p>Welcome to my personal site.</p>
          </section>
        )}

        {page === "about" && (
          <section>
            <h1>About</h1>
            <p>Write about yourself here.</p>
          </section>
        )}

        {page === "projects" && (
          <section>
            <h1>Projects</h1>
            <p>List your projects here.</p>
          </section>
        )}

        {page === "contact" && (
          <section>
            <h1>Contact</h1>
            <p>Put your email / links here.</p>
          </section>
        )}
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} [Your Name]</small>
      </footer>
    </div>
  );
}

export default App;
