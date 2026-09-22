const technologiesWithLogos = new Set([
  "Python", "PyTorch", "React", "CSharp", "MySQL", "Docker", "Java"
]);

const getLogoFilename = (tech: string) => {
  if (tech === "C#") return "CSharp";
  return tech;
};

const projects = [
  {
    title: "Music Generation with RNN, LSTM & Transformer",
    technologies: ["Python", "PyTorch", "RNN", "LSTM", "Transformer", "NLP"],
    date: "Apr. 2026",
    link: "https://github.com/LalCelik/Music_Generation_NLP",
    bullets: [
      "Implemented and compared RNN, LSTM, and Transformer architectures for symbolic music generation using a dataset of 3,840 ABC-notation folk tunes (around 1.2M characters).",
      "Built the full preprocessing pipeline including tokenizing ABC notation, constructing a 94-character vocabulary, and generating around 1.2M sliding-window training sequences, and trained the LSTM model, which achieved the best test perplexity of 1.83 versus 2.57 (RNN) and 2.31 (Transformer).",
      "Evaluated models with perplexity, pitch distribution similarity, step/duration statistics, and a qualitative listening test to assess musical coherence and key consistency."
    ]
  },
  {
    title: "Handwritten Mathematical Expression Recognition",
    technologies: ["Python", "PyTorch", "CNN", "BLSTM", "Transformer", "CROHME"],
    date: "Jan. 2025",
    bullets: [
      "Collaborated to develop a system that converts handwritten mathematical expressions into LaTeX, comparing CNN-based symbol classification, BLSTM-CTC sequence modeling, and a Transformer encoder-decoder.",
      "Designed the preprocessing and tokenization pipeline, evaluated models on the CROHME 2023 dataset, and demonstrated that the Transformer model achieved the highest BLEU and exact match performance."
    ]
  },
  {
    title: "Processor Design",
    technologies: ["RISC-V ISA", "SystemVerilog"],
    date: "Jun. 2023",
    bullets: [
      "Designed and built a processor using logic gates and basic components, supporting RISC-V instructions via a single and multi-cycle approach. Implemented key components including the ALU, registers, control unit, and instruction memory, ensuring the processor accurately executed RISC-V instructions.",
      "Wrote a set of RISC-V ISA instructions and demonstrated the accuracy of the processor implementation by synthesizing into the FPGA of a TU PYNQ-Z2 and running the assembly code instructions."
    ]
  },
  {
    title: "Social Hosting App",
    technologies: ["React", "CSharp", "Google Maps API", "Mapbox"],
    subtitle: "Hackathon Project",
    date: "Jan. 2025",
    bullets: [
      "Collaborated at a hackathon to build a full-stack web app where users can create profiles, share hosting availability, and coordinate stays with friends.",
      "Integrated Google Maps API and Mapbox for interactive maps with custom markers, geolocation, and availability visualization.",
      "The project was later selected by the organizing Northeastern University club to be featured in their promotional materials."
    ]
  },
  {
    title: "Concert Database",
    technologies: ["Python", "MySQL", "DataGrip", "Docker"],
    date: "Jan. 2024",
    bullets: [
      "Conceptualized and built a database-driven platform where users can explore concerts, artists, and venues.",
      "Implemented REST API endpoints in Python for querying and managing concert data, and developed a prototype UI."
    ]
  },
  {
    title: "Battleship",
    technologies: ["Java", "IntelliJ"],
    date: "Jun. 2023",
    bullets: [
      "Developed a Java-based Battleship game featuring heuristic and rule-based AI opponents with adjustable difficulty.",
      "Integrated server communication using JSON to enable multiplayer gameplay against AI of varying levels."
    ]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="projects-container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <div className="project-title-row">
                  <h3 className="project-title">{project.title}</h3>
                  {'link' in project && project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-github-link" title="View on GitHub">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                </div>
                {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                {project.date && <p className="project-date">{project.date}</p>}
              </div>
              <ul className="project-bullets">
                {project.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
              <div className="project-tech">
                {project.technologies.map((tech) => {
                  const hasLogo = technologiesWithLogos.has(tech);
                  return hasLogo ? (
                    <img
                      key={tech}
                      src={`/logos/${getLogoFilename(tech)}.png`}
                      alt={tech}
                      className="project-tech-logo"
                      title={tech}
                    />
                  ) : (
                    <span key={tech} className="project-tech-tag">{tech}</span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
  