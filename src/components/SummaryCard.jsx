import { formatCurrency } from '../utils/helpers'


export default function SummaryCard({ title, value, icon, colorClass, subText, trend }) {
  return (
    <div className={`card summary-card border-0 shadow-sm h-100`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <p className="text-muted mb-1" style={{ fontSize: 13 }}>{title}</p>
            <h4 className={`mb-0 fw-semibold ${colorClass}`}>
              {formatCurrency(value)}
            </h4>
          </div>
          <div
            className={`rounded-circle d-flex align-items-center justify-content-center`}
            style={{ width: 44, height: 44, fontSize: 20,
              background: colorClass.includes('success') ? '#d1fae5' :
                          colorClass.includes('danger')  ? '#fee2e2' : '#e0e7ff' }}
          >
            {icon}
          </div>
        </div>
        {subText && (
          <p className={`mt-2 mb-0 small ${trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-muted'}`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : ''} {subText}
          </p>
        )}
      </div>
    </div>
  )
}