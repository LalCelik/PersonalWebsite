import { Link, useParams } from "react-router-dom";
import { projects, technologiesWithLogos, getLogoFilename } from "../data/projects.js";
import CircuitDecoration from "../components/CircuitDecoration.js";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="deco-page">
        <CircuitDecoration />
        <section className="section project-detail-section">
          <div className="project-detail-container">
            <Link to="/" className="project-detail-back">← Back to Projects</Link>
            <h2>Project not found</h2>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="deco-page">
      <CircuitDecoration />
      <section className="section project-detail-section">
      <div className="project-detail-container">
        <Link to="/" className="project-detail-back">← Back to Projects</Link>

        {project.heroVideo ? (
          <div
            className={
              project.heroVideoFit === "contain"
                ? "project-detail-image project-detail-image-contain"
                : "project-detail-image"
            }
          >
            <video
              className={
                project.heroVideoFit === "contain"
                  ? "project-detail-hero-video project-detail-hero-video-contain"
                  : "project-detail-hero-video"
              }
              src={project.heroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        ) : project.heroImageFit === "contain" ? (
          <div className="project-detail-image project-detail-image-contain">
            <img
              src={project.heroImage ?? "/project-placeholder.svg"}
              alt=""
              className="project-detail-hero-image-contain"
            />
          </div>
        ) : (
          <img src={project.heroImage ?? "/project-placeholder.svg"} alt="" className="project-detail-image" />
        )}

        <div className="project-detail-header">
          <div className="project-title-row">
            <h1 className="project-detail-title">{project.title}</h1>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
                title="View on GitHub"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
            )}
          </div>
          {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
          {project.date && <p className="project-date">{project.date}</p>}
        </div>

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

        <div className="project-detail-body">
          <h2 className="project-detail-section-heading">Summary</h2>
          <ul className="project-detail-bullets">
            {project.bullets.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>

          {project.details && project.details.length > 0 && (
            <>
              <h2 className="project-detail-section-heading">Details</h2>
              <div className="project-detail-sections">
                {project.details.map((section) => (
                  <div className="project-detail-subsection" key={section.heading}>
                    <h3>{section.heading}</h3>
                    <p>{section.body}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {project.media?.videos && project.media.videos.length > 0 && (
            <>
              <h2 className="project-detail-section-heading">Demo</h2>
              {project.media.videos.map((video) => (
                <figure
                  className={
                    video.size === "small"
                      ? "project-detail-figure project-detail-figure-small"
                      : "project-detail-figure"
                  }
                  key={video.src}
                >
                  <video
                    className="project-detail-video"
                    controls
                    preload="metadata"
                    src={video.src}
                  />
                  {video.caption && <figcaption>{video.caption}</figcaption>}
                </figure>
              ))}
            </>
          )}

          {project.media?.images && project.media.images.length > 0 && (
            <>
              <h2 className="project-detail-section-heading">Results</h2>
              <div className="project-detail-images">
                {project.media.images.map((image) => (
                  <figure className="project-detail-figure" key={image.src}>
                    <img src={image.src} alt={image.alt} />
                    {image.caption && <figcaption>{image.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </>
          )}

          {project.media?.audio && project.media.audio.length > 0 && (
            <>
              <h2 className="project-detail-section-heading">Listen to the Output</h2>
              <div className="project-detail-audio-list">
                {project.media.audio.map((clip) => (
                  <div className="project-detail-audio-item" key={clip.src}>
                    <span className="project-detail-audio-label">{clip.label}</span>
                    <audio controls src={clip.src} />
                  </div>
                ))}
              </div>
            </>
          )}

          {project.paper && (
            <a
              href={project.paper.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-detail-paper-link"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
              <span>{project.paper.label}</span>
            </a>
          )}
        </div>
      </div>
    </section>
    </div>
  );
}
