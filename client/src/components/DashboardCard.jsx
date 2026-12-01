// A statistic card for the dashboard: icon, value, label.
// value can be a string or a <span> so long numbers wrap nicely.
export default function DashboardCard({ icon, color, label, children }) {
  return (
    <div className="dashboard-card h-100 p-4 rounded-4 bg-white shadow-sm">
      <div className="d-flex align-items-start justify-content-between">
        <div className="flex-grow-1">
          <p className="text-secondary small text-uppercase fw-semibold mb-1">{label}</p>
          <div className="fs-3 fw-bold text-navy text-break">{children}</div>
        </div>
        <div
          className="stat-icon d-flex align-items-center justify-content-center rounded-3 flex-shrink-0 ms-3"
          style={{ background: color }}
        >
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
    </div>
  );
}
