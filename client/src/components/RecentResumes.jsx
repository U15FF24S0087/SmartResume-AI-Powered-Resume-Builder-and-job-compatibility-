import { Link } from 'react-router-dom';

const fmt = (d) =>
  d ? new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';

export default function RecentResumes({ resumes, loading, onCreate, creating }) {
  if (loading) {
    return (
      <div className="card card-custom p-4">
        <div className="placeholder-glow">
          <span className="placeholder col-4 mb-3 d-block rounded"></span>
          <span className="placeholder col-12 d-block rounded mb-2"></span>
          <span className="placeholder col-12 d-block rounded mb-2"></span>
          <span className="placeholder col-12 d-block rounded"></span>
        </div>
      </div>
    );
  }

  if (!resumes || resumes.length === 0) {
    return (
      <div className="card card-custom p-5 text-center">
        <i className="bi bi-file-earmark-plus text-secondary" style={{ fontSize: '2.5rem' }}></i>
        <h6 className="fw-bold mt-3 mb-1">No resumes yet</h6>
        <p className="text-secondary small mb-3">
          Create your first resume and it will appear here.
        </p>
        <div>
          <button className="btn btn-navy px-4" onClick={onCreate} disabled={creating}>
            {creating ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Creating…
              </>
            ) : (
              <>
                <i className="bi bi-plus-lg me-2"></i>Create New Resume
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-custom">
      <div className="card-header card-header-custom d-flex justify-content-between align-items-center">
        <span className="fw-bold">Recent Resumes</span>
        <span className="badge bg-navy">{resumes.length}</span>
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr className="table-light">
              <th className="ps-3">Title</th>
              <th>Status</th>
              <th>Created</th>
              <th>Last Updated</th>
              <th className="pe-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {resumes.map((r) => (
              <tr key={r._id}>
                <td className="ps-3 fw-semibold text-navy">{r.title}</td>
                <td>
                  <span
                    className={`badge ${
                      r.status === 'complete' ? 'bg-success' : 'bg-warning text-dark'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="text-secondary small">{fmt(r.createdAt)}</td>
                <td className="text-secondary small">{fmt(r.updatedAt)}</td>
                <td className="pe-3 text-end">
                  <Link
                    to={`/dashboard/resumes/${r._id}/preview`}
                    className="btn btn-outline-navy btn-sm me-2"
                  >
                    <i className="bi bi-eye me-1"></i>View
                  </Link>
                  <Link
                    to={`/dashboard/resumes/${r._id}`}
                    className="btn btn-navy btn-sm"
                  >
                    <i className="bi bi-pencil me-1"></i>Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
