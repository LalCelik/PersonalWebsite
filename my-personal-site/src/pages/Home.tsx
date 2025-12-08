import "../styles/Home.css";

export default function Home() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="main">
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
          onClick={() => scrollToSection("about")}
          aria-label="Scroll to about section"
        >
          ↓
        </button>
      </section>

      <section id="about" className="section about">
        <h2>About</h2>
        <p>Quick intro about you.</p>
      </section>

      <section id="projects" className="section projects">
        <h2>Featured Projects</h2>
        <p>A preview of your top work.</p>
      </section>
    </main>
  );
}
