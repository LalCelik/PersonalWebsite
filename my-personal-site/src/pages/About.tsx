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
    <>
      <section id="about" className="section about-section">
        {/* Info Section */}
        <div className="info-section">
          <div className="info-photo-rect">
            <img src="/photo.png" alt="Portrait" className="info-img" />
          </div>
          <div className="info-details">
            <h1 className="info-heading">Hello, I'm Lal!</h1>
            <p className="info-bio-text">
              I am a Computer Science student at Northeastern University concentrating in Artificial Intelligence with a minor in Business Administration. My interests include machine learning, backend development, and full-stack engineering, particularly in building software that can be applied across industries.
            </p>
            <p className="info-bio-text">
              I have worked in fintech and SaaS environments, developing production software and adapting solutions to varied operational needs. I enjoy identifying opportunities for machine learning and backend improvements within existing systems and applying my technical background to new domains. I am particularly drawn to learning how unfamiliar industries operate and using that understanding to build effective technical solutions.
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

          <div className="education-card education-card-small">
            <div className="education-card-wrapper">
              <div className="education-top-section">
                <img src="/LSE_Logo.png" alt="London School of Economics" className="education-logo" />
                <div className="education-content">
                  <div className="education-item">
                    <h3>London School of Economics</h3>
                    <p className="education-degree">Summer Program</p>
                    <p className="education-degree">London, UK</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="education-card education-card-small">
            <div className="education-card-wrapper">
              <div className="education-top-section">
                <img src="/berkshireschool.png" alt="Berkshire School" className="education-logo" />
                <div className="education-content">
                  <div className="education-item">
                    <h3>Berkshire School</h3>
                    <p className="education-degree">High School</p>
                    <p className="education-degree">Shefield, MA</p>
                    <p className="education-date">2019 - 2022</p>
                  </div>
                </div>
              </div>
              <p className="education-coursework"><strong>Relevant Coursework:</strong> High Honor Roll, Distinction in Science & Art</p>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}