import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio"
          title="Featured Projects"
          description="Explore my work across software engineering, artificial intelligence, mobile development, database management, and computer networking."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              className="card project-card"
              delay={index * 80}
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="project-image"
                  loading="lazy"
                />
              )}

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="badge-list compact">
                  {project.stack.map((item) => (
                    <span key={item} className="badge">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button secondary"
                    >
                      View Source Code
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button ghost"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects