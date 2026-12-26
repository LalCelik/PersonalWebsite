import CircuitDecoration from "../components/CircuitDecoration.js";
import { technologiesWithLogos, getLogoFilename } from "../data/projects.js";

const experiences = [
  {
    company: "MasterControl",
    role: "AI and Machine Learning Engineer Co-op",
    location: "Boston, MA",
    date: "Jul. 2025 – Dec. 2025",
    bullets: [
      "Developed multilingual document translation supporting 3 languages within a production ML workflow, expanding platform accessibility for global users.",
      "Designed and executed production-scale load tests for semantic search embeddings, evaluating model performance and throughput under high-traffic conditions.",
      "Built and maintained data preprocessing pipelines for NLP and embedding model training and evaluation, streamlining ingestion of multilingual document data into the production workflow."
    ],
    logo: "/companies/mastercontrol.png",
    technologies: ["Python", "PyTorch", "FastAPI", "Docker", "AWS"]
  },
  {
    company: "SEI Investments Company",
    role: "Software Engineer Co-op",
    location: "Boston, MA",
    date: "Jul. 2024 – Dec. 2024",
    bullets: [
      "Developed and integrated new UI features and pages for asset management software, utilizing C#, AutoMapper, and React.js for full-stack development, enhancing the user interface and usability.",
      "Resolved backend database issues by constructing efficient SQL queries in PostgreSQL. Migrated the application from Angular to React.js and enhanced data visualization with Chart.js and Semantic UI React.",
      "Participated in Agile workflows, prioritizing bug fixes in sprints and collaboration through GitHub. Used Docker to containerize development environments."
    ],
    logo: "/companies/sei.png",
    technologies: ["CSharp", "React", "PostgreSQL", "Docker", "Git"]
  },
  {
    company: "Microsoft",
    role: "Web/Software Developer Intern",
    location: "Istanbul, Turkey",
    date: "Jul. 2023 – Aug. 2023",
    bullets: [
      "Developed a user interface using HTML and CSS that allowed engineers to access information about their tasks, professional development workshops, and projects.",
      "Wrote MySQL queries to extract task and workshop data and surface it through dedicated views on the UI.",
      "Utilized Python, Flask, MySQL, and PostgreSQL to perform CRUD operations on a Microsoft database.",
      "Collaborated with a group of interns with a focus on Flask implementations and pitched final project to the head of the internship program through Microsoft Azure DevOps."
    ],
    logo: "/companies/microsoft.png",
    technologies: ["Python", "Flask", "MySQL", "PostgreSQL", "Azure DevOps"]
  }
];

export default function Experience() {
  return (
    <div className="deco-page">
      <CircuitDecoration />

      <section id="experience" className="section experience-section">
      <div className="experience-container">
        <h2>Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              {index > 0 && <div className="experience-connector" />}
              <div className="experience-card">
                <div className="experience-card-main">
                  <div className="experience-header">
                    <img src={exp.logo} alt={exp.company} className="experience-logo" />
                    <div className="experience-header-content">
                      <div className="experience-title-row">
                        <h3 className="experience-company">{exp.company}</h3>
                        <span className="experience-date">{exp.date}</span>
                      </div>
                      <p className="experience-role">{exp.role}</p>
                      <p className="experience-location">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="experience-bullets">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <div className="experience-tech">
                  {exp.technologies.map((tech) => {
                    const hasLogo = technologiesWithLogos.has(tech);
                    return (
                      <div className="skill-tile" key={tech}>
                        {hasLogo && (
                          <img
                            src={`/logos/${getLogoFilename(tech)}.png`}
                            alt={tech}
                            className="skill-icon-img"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <span className="skill-name">{tech}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {index < experiences.length - 1 && <div className="experience-connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
