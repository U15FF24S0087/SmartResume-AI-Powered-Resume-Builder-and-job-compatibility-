const fmt = (d) =>
  d ? new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';

export default function AnalysisHistory({ analyses, loading }) {
  if (loading) {
    return (
      <div className="card card-custom p-4">
        <div className="placeholder-glow">
          <span className="placeholder col-4 mb-3 d-block rounded"></span>
          <span className="placeholder col-12 d-block rounded mb-2"></span>
          <span className="placeholder col-12 d-block rounded"></span>
        </div>
      </div>
    );
  }

  if (!analyses || analyses.length === 0) {
    return (
      <div className="card card-custom p-5 text-center">
        <i className="bi bi-clipboard2-data text-secondary" style={{ fontSize: '2.5rem' }}></i>
        <h6 className="fw-bold mt-3 mb-1">No analyses yet</h6>
        <p className="text-secondary small mb-0">
          Once you run a resume analysis or job match, the results and
          compatibility scores will be listed here.
        </p>
      </div>
    );
  }

  return (
    <div className="card card-custom">
      <div className="card-header card-header-custom d-flex justify-content-between align-items-center">
        <span className="fw-bold">Resume Analysis History</span>
        <span className="badge bg-navy">{analyses.length}</span>
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr className="table-light">
              <th className="ps-3">Resume</th>
              <th>Job Title</th>
              <th>Compatibility</th>
              <th>Date</th>
              <th className="pe-3 text-end">Details</th>
            </tr>
          </thead>
          <tbody>
            {analyses.map((a) => {
              const score = Math.round(a.compatibilityScore || 0);
              const barColor =
                score >= 70 ? 'bg-success' : score >= 45 ? 'bg-warning' : 'bg-danger';
              return (
                <tr key={a._id}>
                  <td className="ps-3 fw-semibold text-navy">
                    {a.resumeId?.title || 'Deleted resume'}
                  </td>
                  <td className="text-secondary">{a.jobTitle}</td>
                  <td style={{ minWidth: 160 }}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="progress flex-grow-1" style={{ height: 8 }}>
                        <div
                          className={`progress-bar ${barColor}`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                      <span className="fw-bold small">{score}%</span>
                    </div>
                  </td>
                  <td className="text-secondary small">{fmt(a.createdAt)}</td>
                  <td className="pe-3 text-end">
                    <button className="btn btn-outline-navy btn-sm" disabled title="Analysis detail view arrives with the ATS module">
                      <i className="bi bi-eye me-1"></i>View
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
