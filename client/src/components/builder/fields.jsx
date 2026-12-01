// Small helpers shared by all builder forms.

export function Field({ label, value, onChange, type = 'text', placeholder, rows, maxLength, hint }) {
  return (
    <div className="col-md-6">
      <label className="form-label small fw-semibold">{label}</label>
      {rows ? (
        <textarea
          className="form-control form-control-sm"
          rows={rows}
          maxLength={maxLength}
          placeholder={placeholder}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type={type}
          className="form-control form-control-sm"
          placeholder={placeholder}
          maxLength={maxLength}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {hint && <div className="form-text" style={{ fontSize: '.72rem' }}>{hint}</div>}
    </div>
  );
}

export function SectionCard({ icon, title, count, children, actions }) {
  return (
    <div className="card card-custom mb-3">
      <div className="card-header card-header-custom d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className={`bi ${icon} me-2 text-navy`}></i>
          {title}
          {count > 0 && (
            <span className="badge bg-navy ms-2">{count}</span>
          )}
        </span>
        {actions}
      </div>
      <div className="card-body p-3">{children}</div>
    </div>
  );
}
