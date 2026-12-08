import { useEffect, useState } from 'react';
import { ExternalLink, Github, Lightbulb, Maximize2, X } from 'lucide-react';
import { hackathonConcepts, projectCategories, projects } from '../data/portfolioData';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 · Projects</span>
          <h2 className="section-title">Shipped Software, AI &amp; Robotics Systems</h2>
          <p className="section-subtitle">
            Built and deployed projects across full-stack web apps, Gemini AI workflows, IoT water
            telemetry, and dual-ESP32 robotics. Hackathon ideas are separated below.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="card project-card">
              <div>
                <div className="project-top-row">
                  <span className="chip chip-accent chip-mono">{project.category}</span>
                  <span className="chip chip-mono">{project.status}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <div className="chip-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip chip-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <Maximize2 size={15} />
                  <span>Architecture &amp; Details</span>
                </button>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link-btn"
                    >
                      <Github size={15} />
                      <span>Repo</span>
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link-btn"
                    >
                      <ExternalLink size={15} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="concepts-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Lightbulb size={18} color="var(--accent)" />
            <h3 className="concepts-heading">Hackathons &amp; Ideathon Concepts</h3>
          </div>
          <p className="section-subtitle" style={{ marginBottom: '18px', fontSize: '0.92rem' }}>
            Problem statements and system architectures explored in hackathons — clearly labeled
            separately from built/shipped projects above.
          </p>

          <div className="two-col-grid">
            {hackathonConcepts.map((concept) => (
              <div key={concept.title} className="card" style={{ padding: '18px 20px' }}>
                <div style={{ marginBottom: '8px' }}>
                  <span className="chip chip-mono">{concept.badge}</span>
                </div>
                <h4 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>
                  {concept.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {concept.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="chip-row" style={{ marginBottom: '10px' }}>
                  <span className="chip chip-accent chip-mono">{selectedProject.category}</span>
                  <span className="chip chip-mono">{selectedProject.status}</span>
                </div>
                <h3 id="modal-project-title" className="project-title" style={{ fontSize: '1.45rem' }}>
                  {selectedProject.title}
                </h3>
                <p className="project-subtitle" style={{ marginBottom: 0 }}>
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                className="icon-btn"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="project-desc">{selectedProject.description}</p>

            <h4 style={{ fontFamily: 'var(--font-display)', margin: '18px 0 8px' }}>
              Key Implementation Highlights
            </h4>
            <ul className="bullet-list" style={{ marginBottom: '18px' }}>
              {selectedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 style={{ fontFamily: 'var(--font-display)', margin: '0 0 10px' }}>Tech Stack</h4>
            <div className="chip-row" style={{ marginBottom: '20px' }}>
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="chip chip-mono">
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.github && (
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Github size={16} />
                <span>View Source on GitHub</span>
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
