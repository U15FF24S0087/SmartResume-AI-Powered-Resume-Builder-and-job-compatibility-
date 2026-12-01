export default function Spinner({ size = 'md', label }) {
  return (
    <div className="d-flex align-items-center gap-2 text-secondary">
      <div
        className={`spinner-border spinner-border-${size}`}
        style={{ color: 'var(--navy)' }}
        role="status"
      >
        <span className="visually-hidden">Loading…</span>
      </div>
      {label && <span className="small fw-medium">{label}</span>}
    </div>
  );
}
