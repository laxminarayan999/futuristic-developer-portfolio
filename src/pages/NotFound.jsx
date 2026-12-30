import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export default function NotFound() {
  return (
    <div className="container page">
      <header className="page-header">
        <div className="eyebrow">404 · {profile.initials}</div>
        <h1>
          Page Not <span className="gradient-text">Found</span>
        </h1>
        <p>That page does not exist in {profile.name}&apos;s portfolio.</p>
      </header>
      <Link className="btn btn-primary" to="/">
        Back to Home
      </Link>
    </div>
  )
}
