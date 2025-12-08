// src/App.tsx
import { useState } from "react";
import Character from "./components/Character.js";
import NavBar from "./components/NavBar.js";
import { Contact } from "./components/Contact.js";
import "./App.css";
import "./styles/Home.css";

type Page = "home" | "about" | "projects" | "contact";

function App() {
  const [page, setPage] = useState<Page>("home");

  const scrollWithinHome = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="app">
      <Character />
      <NavBar onPageChange={setPage} />

      <main className="main">
        {page === "home" && (
          <>
            <section id="home" className="home">
              <div className="home-content">
                <h1>Hi, I’m [Your Name]</h1>
                <p>
                  Short line about who you are and what you do. This is the quick
                  snapshot before people scroll.
                </p>
              </div>

              <button
                className="home-arrow"
                onClick={() => scrollWithinHome("home-about")}
                aria-label="Scroll to about section"
              >
                ↓
              </button>
            </section>

            <section id="home-about" className="section about">
              <h2>About</h2>
              <p>
                A quick intro about you — a couple of sentences that summarize your
                background and interests.
              </p>
            </section>

            <section id="home-projects" className="section projects">
              <h2>Featured Projects</h2>
              <p>
                A short highlight of 2–3 flagship projects. The Projects page will
                go into more detail.
              </p>
            </section>

            <section id="home-contact" className="section">
              <h2>Get in touch</h2>
              <p>
                A small call-to-action that hints at the full Contact page in the
                nav.
              </p>
            </section>
          </>
        )}

        {page === "about" && (
          <section className="section about">
            <h2>About</h2>
            <p>Here you can go into more detail about yourself.</p>
          </section>
        )}

        {page === "projects" && (
          <section className="section projects">
            <h2>Projects</h2>
            <p>
              This page will eventually list your projects in more depth than the
              Home preview.
            </p>
          </section>
        )}

        {page === "contact" && (
          <section className="section">
            <Contact />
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
