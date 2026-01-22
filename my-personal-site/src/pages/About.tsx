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
  const scrollToHobbies = () => {
    const hobbiesSection = document.getElementById('hobbies');
    hobbiesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section id="about" className="section about-section">
        {/* Info Section */}
        <div className="info-section">
          <div className="info-photo-rect">
            <img src="/photo.png" alt="Portrait" className="info-img" />
          </div>
          <div className="info-details">
            <p className="info-bio-text">
              I'm a computer science student passionate about AI, interactive
              systems, and clean software architecture. I enjoy building tools
              that balance technical rigor with thoughtful design.

              citizenships / home town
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
                  <div className="skill-tile" key={skill}>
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

        <div className="education-card-container">
          <div className="education-card">
            <h2>Education</h2>
            <div className="education-content">
              <div className="education-item">
                <h3>University Name</h3>
                <p className="education-degree">Degree, Major</p>
                <p className="education-date">Year - Year</p>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-arrow-container">
          <button className="scroll-arrow" onClick={scrollToHobbies} aria-label="Scroll to hobbies">
            ↓
          </button>
        </div>
      </section>

      <section id="hobbies" className="hobbies-section">
        <div className="hobbies-container">
          <h2>My Hobbies and Interests</h2>
          <div className="hobbies-content">
            <p>add the activities / leaderhsip things here // Content about hobbies and interests will go here.</p>
          </div>
        </div>

        <div className="education-container">
          <div className="education-left">
            <h2>Education</h2>
          </div>
          <div className="education-right">
            <h3>Courses</h3>
            <ul className="courses-list">
              <li>Course 1</li>
              <li>Course 2</li>
              <li>Course 3</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}