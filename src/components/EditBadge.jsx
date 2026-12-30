export default function EditBadge({ label = 'Editable placeholder' }) {
  return <span className="edit-badge" title="Edit in src/data/profile.js">{label}</span>
}
