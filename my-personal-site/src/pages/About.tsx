import CircuitDecoration from "../components/CircuitDecoration.js";

const skillCategories = [
  {
    title: "Robotics & Embedded Systems",
    skills: ["ROS2", "MoveIt", "MoveIt Servo", "TF2", "Gazebo", "RViz", "FPGA", "I2C", "PWM"]
  },
  {
    title: "Languages",
    skills: ["Python", "C", "Java", "C#", "SQL", "SystemVerilog", "TypeScript", "JavaScript", "RISC-V"]
  },
  {
    title: "Libraries & Frameworks",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "NumPy", "SciPy", "FastAPI", "Flask", "React", "ASP.NET"]
  },
  {
    title: "Tools & Systems",
    skills: ["Linux", "Docker", "Git", "GitHub Actions", "VS Code", "LaTeX", "Azure DevOps", "AWS", "MySQL", "PostgreSQL", "MongoDB"]
  }
];

// Map skill names to safe filenames
const getLogoFilename = (skill: string) => {
  const fileMap: Record<string, string> = {
    "C#": "CSharp",
    "MoveIt Servo": "MoveIt",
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
              I'm currently pursuing my M.S. in Robotics at Northwestern University. I previously studied Computer Science with a concentration in Artificial Intelligence and a minor in Business Administration at Northeastern University. I have industry experience in machine learning and software engineering through my time at MasterControl, SEI Investments, and Microsoft.
            </p>
            <p className="info-bio-text">
              My background is primarily in machine learning and software engineering, but I was drawn to robotics because I wanted to work on systems that combine software with hardware. I'm particularly interested in computer vision, robot perception, and how robots can learn about their surroundings and adapt to changes in both their environment and their own bodies.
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
              <p className="education-coursework"><strong>Relevant Coursework:</strong> Robotic Manipulation, Embedded Systems in Robotics, Theory of Machines: Dynamics, Microcontroller System Design, Intro to Mechatronics</p>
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