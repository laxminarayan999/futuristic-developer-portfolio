import EditBadge from '../components/EditBadge'
import { editableSections, profile } from '../data/profile'

const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFile}`

export default function Resume() {
  return (
    <div className="container page">
      <header className="page-header">
        <div className="eyebrow">Resume · {profile.initials}</div>
        <h1>
          Resume &amp; <span className="gradient-text">Download</span>
        </h1>
        <p>
          Download a resume for {profile.name} ({profile.initials}), or customize this section with
          your verified education, experience, and certifications.
        </p>
      </header>

      <section className="download-panel" aria-labelledby="download-heading">
        <div>
          <h2 id="download-heading">
            {profile.name} — Resume {profile.resumeIsTemplate ? '(Template)' : ''}
          </h2>
          <p>
            {profile.resumeIsTemplate
              ? 'This is a clean, editable placeholder PDF containing only your name, initials, and customization reminders. Replace public/Laxmi-Narayan-Sahu-Resume-TEMPLATE.pdf with your actual resume and update profile.resumeFile in src/data/profile.js.'
              : 'Download the latest version of the resume.'}
          </p>
        </div>
        <a
          className="btn btn-primary"
          href={resumeHref}
          download={profile.resumeFile}
        >
          ↓ Download Resume {profile.resumeIsTemplate ? 'Template' : ''}
        </a>
      </section>

      {profile.resumeIsTemplate && (
        <div className="section-block">
          <div className="edit-note">
            <div>
              <strong>Placeholder file:</strong> No qualifications or work history were invented.
              Upload your real PDF to <code>public/</code> and set{' '}
              <code>profile.resumeFile</code> and <code>profile.resumeIsTemplate = false</code> in{' '}
              <code>src/data/profile.js</code>.
            </div>
          </div>
        </div>
      )}

      <section className="section-block" aria-labelledby="resume-sections">
        <h2 id="resume-sections" className="section-title">
          Sections to <span className="gradient-text">Complete</span>
        </h2>
        <div className="grid-3">
          {editableSections.resume.map((section) => (
            <div className="card" key={section.title}>
              <EditBadge />
              <h3>{section.title}</h3>
              <p>{section.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
