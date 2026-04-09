import { useApp } from '../context/AppContext'

export default function RoleSwitcher() {
  const { role, setRole } = useApp()

  return (
    <div className="d-flex align-items-center gap-2">
      <span className="text-muted" style={{ fontSize: 13 }}>Role:</span>
      <select
        className="form-select form-select-sm"
        style={{ width: 'auto', fontSize: 13 }}
        value={role}
        onChange={e => setRole(e.target.value)}
      >
        <option value="admin">Admin</option>
        <option value="viewer">Viewer</option>
      </select>

      <span className={`badge ${role === 'admin' ? 'bg-primary' : 'bg-secondary'}`}>
        {role === 'admin' ? '✏️ Admin' : '👁 Viewer'}
      </span>
    </div>
  )
}