import EditBadge from '../components/EditBadge'
import { editableSections, profile } from '../data/profile'

export default function Projects() {
  return (
    <div className="container page">
      <header className="page-header">
        <div className="eyebrow">Projects · {profile.initials}</div>
        <h1>
          Selected <span className="gradient-text">Projects</span>
        </h1>
        <p>
          Project cards for {profile.name}. These are editable templates — no projects or
          achievements have been invented.
        </p>
      </header>

      <div className="edit-note">
        <div>
          <strong>Add your real work:</strong> Update <code>editableSections.projects</code> in{' '}
          <code>src/data/profile.js</code> with your project titles, descriptions, tech stacks,
          repository links, and live demos.
        </div>
      </div>

      <section className="section-block">
        <div className="grid-3">
          {editableSections.projects.map((project) => (
            <article className="card" key={project.number}>
              <EditBadge label="Sample project" />
              <span className="project-number">PROJECT / {project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tag-list">
                {project.tags.map((tag) => (
                  <li className="tag" key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="card-footer">
                {project.link ? (
                  <a className="btn btn-ghost" href={project.link} target="_blank" rel="noreferrer noopener">
                    View Project →
                  </a>
                ) : (
                  <span className="edit-badge">Add your project link</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
