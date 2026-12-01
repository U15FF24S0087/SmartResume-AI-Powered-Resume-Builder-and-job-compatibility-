// Reusable confirmation modal (used for resume deletion etc.)
export default function ConfirmDialog({
  show,
  title,
  message,
  confirmLabel = 'Confirm',
  confirmClass = 'btn-danger',
  onConfirm,
  onCancel,
}) {
  if (!show) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(11, 31, 58, 0.5)' }}
      onClick={onCancel}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{ maxWidth: 420 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 rounded-4 shadow">
          <div className="modal-header border-0">
            <h6 className="modal-title fw-bold text-navy">
              <i className="bi bi-exclamation-triangle text-danger me-2"></i>
              {title}
            </h6>
            <button className="btn-close" onClick={onCancel} />
          </div>
          <div className="modal-body text-secondary">{message}</div>
          <div className="modal-footer border-0">
            <button className="btn btn-outline-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button className={`btn ${confirmClass}`} onClick={onConfirm}>
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
