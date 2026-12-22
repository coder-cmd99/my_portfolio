import projects from "../data/projects.js";

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual ${project.visual}`} aria-hidden="true">
      <div className="visual-window">
        <div className="visual-topbar">
          <span /><span /><span />
          <div className="visual-address" />
        </div>
        <div className="visual-content">
          <div className="visual-side">
            <span /><span /><span /><span />
          </div>
          <div className="visual-main">
            <div className="visual-heading" />
            <div className="visual-feature">
              <i className={`bi ${project.icon}`} />
            </div>
            <div className="visual-lines"><span /><span /></div>
          </div>
        </div>
      </div>
      <span className="visual-floating-icon"><i className={`bi ${project.icon}`} /></span>
    </div>
  );
}

function Projects() {
  return (
    <section className="section section-soft" id="projects">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Selected work</p>
          <h2>Projects that turn ideas <span className="accent-text">into practice</span></h2>
          <p>A selection of academic and personal projects I have worked on.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {projects.map((project, index) => (
            <div
              className="col-md-6 col-xl-4"
              key={project.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` }}
            >
              <article className="project-card h-100">
                <ProjectVisual project={project} />
                <div className="project-body">
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <h3>{project.title}</h3>
                    <span className="project-index">0{index + 1}</span>
                  </div>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span className="project-tag" key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <i className="bi bi-github me-2" />GitHub
                    </a>
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Live Demo <i className="bi bi-arrow-up-right ms-1" />
                      </a>
                    ) : (
                      <span className="project-unavailable">Demo unavailable</span>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="text-center mt-5" data-reveal>
          <a
            className="btn btn-outline-custom"
            href="https://github.com/coder-cmd99"
            target="_blank"
            rel="noreferrer"
          >
            View More Projects <i className="bi bi-arrow-up-right ms-2" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
