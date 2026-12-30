import { useState } from 'react'
import EditBadge from '../components/EditBadge'
import { profile } from '../data/profile'

export default function Contact() {
  const [message, setMessage] = useState('')
  const [warning, setWarning] = useState(false)

  const emailIsPlaceholder = profile.email.includes('EDIT:')

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const from = String(data.get('email') || '').trim()
    const subject = String(data.get('subject') || '').trim()
    const body = String(data.get('message') || '').trim()

    if (emailIsPlaceholder) {
      setWarning(true)
      setMessage(
        'The contact email is still an editable placeholder. Set profile.email in src/data/profile.js before using this form.'
      )
      return
    }

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject || `Portfolio message from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} <${from}>\n\n${body}`)}`
    setWarning(false)
    setMessage('Opening your email app to send the message…')
    window.location.href = mailto
  }

  return (
    <div className="container page">
      <header className="page-header">
        <div className="eyebrow">Contact · {profile.initials}</div>
        <h1>
          Get in <span className="gradient-text">Touch</span>
        </h1>
        <p>
          Reach out to {profile.name} ({profile.initials}). Replace the marked contact placeholders
          in <code>src/data/profile.js</code> with your real details before publishing.
        </p>
      </header>

      <div className="contact-grid">
        <section className="card" aria-labelledby="contact-info">
          <h2 id="contact-info" style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>
            Contact Details
          </h2>
          <dl className="info-list">
            <div className="info-row">
              <dt>Name</dt>
              <dd>{profile.name}</dd>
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
              <dt>Location</dt>
              <dd>{profile.location}</dd>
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
            <div className="info-row">
              <dt>Other</dt>
              <dd>{profile.otherSocialUrl}</dd>
            </div>
          </dl>
        </section>

        <section className="card" aria-labelledby="contact-form">
          <EditBadge label="Requires your email address" />
          <h2 id="contact-form" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
            Send a Message
          </h2>
          <p style={{ marginBottom: '1.5rem' }}>
            This form prepares an email in your visitor&apos;s mail app — no backend or private
            credentials are required.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" required placeholder="Your full name" />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Your email</label>
              <input id="contact-email" name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" type="text" placeholder="Hello Laxmi Narayan Sahu" />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" required placeholder="Write your message here…" />
            </div>
            <button type="submit" className="btn btn-primary">
              Prepare Email →
            </button>
            {message && (
              <p className={`form-message${warning ? ' warning' : ''}`} role="status">
                {message}
              </p>
            )}
          </form>
        </section>
      </div>
    </div>
  )
}
