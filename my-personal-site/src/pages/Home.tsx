export default function Home() {
  return (
    <section id="home" className="home">
      <div className="home-inner">
        <div className="home-content">
          <h1>Lal Celikbilek</h1>
          <p>
            AI/ML Engineer | Software Engineer | Full-stack Engineer | Researcher
            Software & AI engineer building thoughtful, human-centered systems.
            Avaliablity: May 2026
          </p>
        </div>
      </div>
      <div className="skyline-container">
        <div className="skyline-repeat">
          <img
            src="/boston.png"
            alt="Boston Skyline"
            className="skyline-img"
          />
          <img
            src="/boston.png"
            alt="Boston Skyline"
            className="skyline-img"
          />
          <img
            src="/boston.png"
            alt="Boston Skyline"
            className="skyline-img"
          />
        </div>
      </div>
    </section>
  );
}
