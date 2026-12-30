import EditBadge from '../components/EditBadge'
import { editableSections, profile } from '../data/profile'

export default function About() {
  return (
    <div className="container page">
      <header className="page-header">
        <div className="eyebrow">About Me · {profile.initials}</div>
        <h1>
          About <span className="gradient-text">{profile.name}</span>
        </h1>
        <p>
          This page introduces {profile.name} ({profile.initials}). The fields marked as editable
          placeholders are intentionally blank of unverified claims — replace them with your own
          accurate details.
        </p>
      </header>

      <div className="edit-note">
        <div>
          <strong>Edit this page:</strong> Open <code>src/data/profile.js</code> to replace all{' '}
          <span className="edit-badge">Editable placeholder</span> entries with verified personal
          information. No education, work history, or achievements have been invented.
        </div>
      </div>

      <section className="section-block" aria-labelledby="about-story">
        <h2 id="about-story" className="section-title">
          Introduction
        </h2>
        <div className="card">
          <EditBadge label="Editable introduction" />
          <h3>Your story, in your words</h3>
          <p>
            {profile.shortBio} Add a factual paragraph about what sparked your interest in
            development, what you enjoy building, and what you are learning next.
          </p>
        </div>
      </section>

      <section className="section-block" aria-labelledby="about-details">
        <h2 id="about-details" className="section-title">
          Personal Details
        </h2>
        <dl className="info-list">
          <div className="info-row">
            <dt>Full Name</dt>
            <dd>{profile.name}</dd>
          </div>
          <div className="info-row">
            <dt>Brand Initials</dt>
            <dd>{profile.initials}</dd>
          </div>
          <div className="info-row">
            <dt>Role / Title</dt>
            <dd>{profile.tagline}</dd>
          </div>
          <div className="info-row">
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
          <div className="info-row">
            <dt>Email</dt>
            <dd>{profile.email}</dd>
          </div>
          <div className="info-row">
            <dt>Phone</dt>
            <dd>{profile.phone}</dd>
          </div>
          <div className="info-row">
            <dt>GitHub</dt>
            <dd>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer noopener">
                github.com/{profile.githubUsername}
              </a>
            </dd>
          </div>
          <div className="info-row">
            <dt>LinkedIn</dt>
            <dd>{profile.linkedinUrl}</dd>
          </div>
        </dl>
      </section>

      <section className="section-block" aria-labelledby="about-focus">
        <h2 id="about-focus" className="section-title">
          Background &amp; Focus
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
