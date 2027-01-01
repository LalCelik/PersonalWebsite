import { useNavigate } from "react-router-dom";
import { projects, technologiesWithLogos, getLogoFilename, type Project } from "../data/projects.js";
import { GithubIcon, LinkedInIcon, MailIcon } from "../components/SocialIcons.js";
import CircuitDecoration from "../components/CircuitDecoration.js";

const OTHER_SLUGS = new Set(["social-hosting-app", "concert-database", "battleship"]);

const mainProjects = projects.filter((p) => !OTHER_SLUGS.has(p.slug));
const otherProjects = projects.filter((p) => OTHER_SLUGS.has(p.slug));

function ProjectCard({ project, onNavigate }: { project: Project; onNavigate: (slug: string) => void }) {
  return (
    <div
      className="project-card"
      role="link"
      tabIndex={0}
      onClick={() => onNavigate(project.slug)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onNavigate(project.slug);
        }
      }}
    >
      <div className="project-card-media">
        {project.media?.coverVideo || (project.media?.videos && project.media.videos.length > 0) ? (
          <video
            className="project-image"
            src={project.media.coverVideo ?? project.media.videos![0].src}
            poster={project.heroImage}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={project.heroImage ?? "/project-placeholder.svg"}
            alt=""
            className="project-image"
          />
        )}
        {project.media?.coverPip && (
          <div className="project-card-pip">
            <video
              className="project-card-pip-video"
              src={project.media.coverPip.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            {project.media.coverPip.label && (
              <span className="project-card-pip-label">{project.media.coverPip.label}</span>
            )}
          </div>
        )}
      </div>
      <div className="project-header">
        <div className="project-title-row">
          <h3 className="project-title">{project.title}</h3>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-github-link"
              title="View on GitHub"
              onClick={(e) => e.stopPropagation()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
          )}
        </div>
        {project.date && <p className="project-date">{project.date}</p>}
      </div>
      <p className="project-summary">{project.summary}</p>
      <div className="project-tech">
        {project.technologies.map((tech) => {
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
  );
}

export default function Projects() {
  const navigate = useNavigate();
  const goToProject = (slug: string) => navigate(`/projects/${slug}`);

  return (
    <div className="deco-page">
      <CircuitDecoration />

      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-text">
            <div className="home-hero-photo-frame">
              <img src="/photo.png" alt="Lal Celikbilek" className="home-hero-photo" />
            </div>
            <div className="home-hero-text-col">
              <h1 className="home-hero-name">Lal Celikbilek</h1>
              <div className="home-hero-lines">
                <p>AI/ML & Robotics Engineer</p>
                <p>M.S. in Robotics student @ Northwestern University</p>
                <p>Available May 2027</p>
              </div>
            </div>
          </div>
          <div className="home-hero-social">
            <a href="https://github.com/LalCelik" target="_blank" rel="noopener noreferrer" className="home-hero-social-btn" title="GitHub" aria-label="GitHub">
              <GithubIcon size={26} />
            </a>
            <a href="mailto:lalcelikbilek7@gmail.com" className="home-hero-social-btn" title="Email" aria-label="Email">
              <MailIcon size={26} />
            </a>
            <a href="https://www.linkedin.com/in/zeynep-lal-celikbilek/" target="_blank" rel="noopener noreferrer" className="home-hero-social-btn" title="LinkedIn" aria-label="LinkedIn">
              <LinkedInIcon size={26} />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="home-hero-resume-btn">
              Resume
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="projects-container">
          <div className="projects-grid">
            {mainProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} onNavigate={goToProject} />
            ))}
          </div>

          {/*
          <div className="projects-divider">
            <span>Other</span>
          </div>

          <div className="projects-grid">
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} onNavigate={goToProject} />
            ))}
          </div>
          */}
        </div>
      </section>
    </div>
  );
}
