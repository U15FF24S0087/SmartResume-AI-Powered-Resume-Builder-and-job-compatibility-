import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Spinner from '../components/Spinner';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../context/ToastContext';
import {
  listResumes,
  createResume,
  duplicateResume,
  deleteResume,
  getErrorMessage,
} from '../services/resumeService';
import { useAuth } from '../context/AuthContext';
import { TEMPLATES } from '../utils/sections';

const fmt = (d) =>
  new Date(d).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

export default function ResumeList() {
  const [resumes, setResumes] = useState(null);
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const load = () => listResumes().then(setResumes).catch((e) => toast(getErrorMessage(e), 'error'));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async () => {
    if (creating) return;
    setCreating(true);
    try {
      const r = await createResume();
      navigate(`/dashboard/resumes/${r._id}`);
    } catch (err) {
      toast(getErrorMessage(err), 'error');
      setCreating(false);
    }
  };

  const handleDuplicate = async (id) => {
    try {
      await duplicateResume(id);
      toast('Resume duplicated');
      load();
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    }
  };

  const handleDelete = async () => {
    const id = toDelete;
    setToDelete(null);
    try {
      await deleteResume(id);
      toast('Resume deleted');
      setResumes((r) => r.filter((x) => x._id !== id));
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-navy mb-1">My Resumes</h4>
          <p className="text-secondary small mb-0">
            Create, edit, duplicate and manage all your resumes.
          </p>
        </div>
        <button className="btn btn-navy px-4" onClick={handleCreate} disabled={creating}>
          <i className="bi bi-plus-lg me-2"></i>
          {creating ? 'Creating…' : 'New Resume'}
        </button>
      </div>

      {!resumes ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner label="Loading resumes…" />
        </div>
      ) : resumes.length === 0 ? (
        <div className="card card-custom p-5 text-center">
          <i className="bi bi-file-earmark-plus text-secondary" style={{ fontSize: '2.5rem' }}></i>
          <h6 className="fw-bold mt-3 mb-1">No resumes yet</h6>
          <p className="text-secondary small mb-3">
            {user?.name?.split(' ')[0]}, create your first resume — it takes just a few minutes.
          </p>
          <div>
            <button className="btn btn-navy px-4" onClick={handleCreate} disabled={creating}>
              <i className="bi bi-plus-lg me-2"></i>
              {creating ? 'Creating…' : 'Create Your First Resume'}
            </button>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {resumes.map((r) => {
            const tpl = TEMPLATES.find((t) => t.id === r.selectedTemplate);
            return (
              <div className="col-md-6 col-xl-4" key={r._id}>
                <div className="card card-custom h-100 p-3">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center text-white"
                      style={{
                        width: 44,
                        height: 44,
                        background: tpl?.accent || '#0b1f3a',
                      }}
                    >
                      <i className="bi bi-file-earmark-text"></i>
                    </div>
                    <span
                      className={`badge ${
                        r.status === 'complete' ? 'bg-success' : 'bg-warning text-dark'
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <h6 className="fw-bold text-navy mb-1 text-truncate">{r.title}</h6>
                  <p className="text-secondary small mb-2">
                    <i className="bi bi-palette me-1"></i>
                    {tpl?.name || 'Modern'} template
                  </p>
                  <p className="text-secondary small mb-3">
                    <i className="bi bi-clock-history me-1"></i>
                    Updated {fmt(r.updatedAt)}
                  </p>
                  <div className="d-flex gap-2 mt-auto">
                    <Link
                      to={`/dashboard/resumes/${r._id}`}
                      className="btn btn-navy btn-sm flex-grow-1"
                    >
                      <i className="bi bi-pencil me-1"></i>Edit
                    </Link>
                    <Link
                      to={`/dashboard/resumes/${r._id}/preview`}
                      className="btn btn-outline-navy btn-sm"
                      title="Preview"
                    >
                      <i className="bi bi-eye"></i>
                    </Link>
                    <button
                      className="btn btn-outline-navy btn-sm"
                      title="Duplicate"
                      onClick={() => handleDuplicate(r._id)}
                    >
                      <i className="bi bi-copy"></i>
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      title="Delete"
                      onClick={() => setToDelete(r._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        show={!!toDelete}
        title="Delete this resume?"
        message="The resume and its analysis history will be permanently removed. This cannot be undone."
        confirmLabel="Delete permanently"
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
