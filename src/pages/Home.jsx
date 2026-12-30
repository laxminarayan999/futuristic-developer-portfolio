import { Link } from 'react-router-dom'
import EditBadge from '../components/EditBadge'
import { editableSections, profile } from '../data/profile'

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div>
          <div className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            Portfolio of {profile.name} · {profile.initials}
          </div>
          <h1>
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-bio">{profile.shortBio}</p>

          <div className="edit-note">
            <div>
              <strong>Personalization in progress:</strong> Items marked with an{' '}
              <span className="edit-badge">Editable placeholder</span> badge are waiting for verified
              details. Update them in <code>src/data/profile.js</code> and replace the resume
              template in <code>public/</code>.
            </div>
          </div>

          <div className="actions">
            <Link className="btn btn-primary" to="/projects">
              Explore Projects →
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Get in Touch
            </Link>
            <Link className="btn btn-ghost" to="/resume">
              Resume
            </Link>
          </div>
        </div>

        <aside className="identity-panel" aria-label={`${profile.name} identity card`}>
          <div className="identity-inner">
            <div className="avatar-orbit" aria-hidden="true">{profile.initials}</div>
            <h2 className="identity-name">{profile.name}</h2>
            <p className="identity-role">{profile.initials} · PERSONAL DEVELOPER PORTFOLIO</p>
            <ul className="identity-list">
              <li>
                <span>BRAND</span>
                <span>{profile.initials}</span>
              </li>
              <li>
                <span>GITHUB</span>
                <span>@{profile.githubUsername}</span>
              </li>
              <li>
                <span>LOCATION</span>
                <span>{profile.location}</span>
              </li>
              <li>
                <span>EMAIL</span>
                <span>{profile.email}</span>
              </li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="section-block" aria-labelledby="home-explore">
        <h2 id="home-explore" className="section-title">
          Explore the <span className="gradient-text">Portfolio</span>
        </h2>
        <div className="grid-3">
          <Link to="/about" className="card" style={{ color: 'inherit' }}>
            <div className="card-icon" aria-hidden="true">◈</div>
            <h3>About Me</h3>
            <p>
              Personal introduction and editable details for {profile.name}. Add your verified
              story, location, and background here.
            </p>
          </Link>
          <Link to="/skills" className="card" style={{ color: 'inherit' }}>
            <div className="card-icon" aria-hidden="true">⌘</div>
            <h3>Skills</h3>
            <p>
              A clean framework for showcasing your languages, frameworks, tools, and strengths
              once you fill them in.
            </p>
          </Link>
          <Link to="/projects" className="card" style={{ color: 'inherit' }}>
            <div className="card-icon" aria-hidden="true">✦</div>
            <h3>Projects</h3>
            <p>
              Structured project cards ready for your real work, live demos, repositories, and
              screenshots.
            </p>
          </Link>
        </div>
      </section>

      <section className="section-block" aria-labelledby="home-start">
        <h2 id="home-start" className="section-title">
          What&apos;s <span className="gradient-text">Next</span>
        </h2>
        <div className="grid-2">
          {editableSections.about.map((item) => (
            <div className="card" key={item.label}>
              <EditBadge />
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
