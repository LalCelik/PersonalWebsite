import CircuitDecoration from "../components/CircuitDecoration.js";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "C", "C#", "Java", "TypeScript", "JavaScript", "SQL", "RISC-V", "SystemVerilog"]
  },
  {
    title: "Libraries & Frameworks",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "NumPy", "FastAPI", "Flask", "React", "ASP.NET"]
  },
  {
    title: "Tools & Systems",
    skills: ["Docker", "Git", "GitHub Actions", "VS Code", "LaTeX", "Visual Studio", "Azure DevOps", "AWS"]
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB"]
  }
];

// Map skill names to safe filenames
const getLogoFilename = (skill: string) => {
  const fileMap: Record<string, string> = {
    "C#": "CSharp",
  };
  return fileMap[skill] || skill;
};

export default function About() {
  return (
    <div className="deco-page">
      <CircuitDecoration />

      <section id="about" className="section about-section">
        {/* Info Section */}
        <div className="info-section">
          <div className="info-photo-rect">
            <img src="/photo.png" alt="Portrait" className="info-img" />
          </div>
          <div className="info-details">
            <h1 className="info-heading">Hello, I'm Lal!</h1>
            <p className="info-bio-text">
              I am an M.S. in Robotics student at Northwestern University, after completing a B.S. in Computer Science concentrating in Artificial Intelligence with a minor in Business Administration at Northeastern University. My background is in machine learning and software engineering, and I am now focused on applying that foundation to robotics, combining perception, learning-based decision-making, and real-time systems to build machines that can sense and act in the physical world.
            </p>
            <p className="info-bio-text">
              Most of my professional experience has been in applied machine learning, building and evaluating NLP and embedding-based systems at MasterControl, with full-stack and backend experience from SEI Investments and Microsoft along the way. I am drawn to the parts of that work that carry over directly into robotics, including model evaluation and working with sensor and language data. I am particularly drawn to applying that background to projects like hand-eye calibration and vision-guided manipulation with a robotic arm.
            </p>
          </div>
        </div>

        <div className="about-container">
          {/* Technologies Section */}
          {skillCategories.map((category) => (
            <div className="skills-block" key={category.title}>
              <h2>{category.title}</h2>
              <div className="skills-tiles">
                {category.skills.map((skill) => (
                  <div className="skill-tile" key={skill} data-skill={skill}>
                    <img
                      src={`/logos/${getLogoFilename(skill)}.png`}
                      alt={skill}
                      className="skill-icon-img"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div className="skill-icon" style={{ display: 'none' }}>{skill[0]}</div>
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="education-cards-wrapper">
          <div className="education-card education-card-large">
            <div className="education-card-wrapper">
              <div className="education-top-section">
                <img src="/NW.png" alt="Northwestern University" className="education-logo" />
                <div className="education-content">
                  <div className="education-item">
                    <h3>Northwestern University</h3>
                    <p className="education-degree">M.S. in Robotics</p>
                    <p className="education-date">2026 - 2028</p>
                  </div>
                </div>
              </div>
              <p className="education-coursework"><strong>Relevant Coursework:</strong> Robotic Manipulation, Computer Vision, Control Systems, Machine Learning for Robotics</p>
            </div>
          </div>

          <div className="education-card education-card-large">
            <div className="education-card-wrapper">
              <div className="education-top-section">
                <img src="/NEU.png" alt="Northeastern University" className="education-logo" />
                <div className="education-content">
                  <div className="education-item">
                    <h3>Northeastern University</h3>
                    <p className="education-degree">B.S. in Computer Science + concentration in Artificial Intelligence</p>
                    <p className="education-degree">Minor in Business Administration</p>
                    <p className="education-date">2022 - 2026</p>
                  </div>
                </div>
              </div>
              <p className="education-coursework"><strong>Relevant Coursework:</strong> Machine Learning, Practical Neural Networks, Artificial Intelligence, Natural Language Processing, Algorithms and Data Structures, Computer Systems, Fundamentals of Computer Organization, Database Design, Web Development</p>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}