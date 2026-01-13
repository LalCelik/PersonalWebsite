const technologiesWithLogos = new Set([
  "Python", "PyTorch", "React", "CSharp", "MySQL", "Docker", "Java"
]);

const getLogoFilename = (tech: string) => {
  if (tech === "C#") return "CSharp";
  return tech;
};

const projects = [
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
                <h3 className="project-title">{project.title}</h3>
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
  