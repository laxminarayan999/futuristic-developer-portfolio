import EditBadge from '../components/EditBadge'
import { editableSections, profile } from '../data/profile'

export default function Skills() {
  return (
    <div className="container page">
      <header className="page-header">
        <div className="eyebrow">Skills · {profile.initials}</div>
        <h1>
          Skills &amp; <span className="gradient-text">Toolbox</span>
        </h1>
        <p>
          A structured showcase for {profile.name}&apos;s technical abilities. Replace the starter
          slots with tools and technologies you can genuinely demonstrate.
        </p>
      </header>

      <div className="edit-note">
        <div>
          <strong>No skills have been assumed:</strong> Each group below is a clearly marked
          placeholder. Edit <code>editableSections.skillGroups</code> in{' '}
          <code>src/data/profile.js</code> to list your real skills.
        </div>
      </div>

      <section className="section-block">
        <div className="grid-3">
          {editableSections.skillGroups.map((group) => (
            <div className="card" key={group.title}>
              <EditBadge />
              <h3>{group.title}</h3>
              <ul className="tag-list" style={{ marginTop: '1rem' }}>
                {group.items.map((item) => (
                  <li className="tag" key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
