import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import LivePreview from '../components/builder/LivePreview';
import DownloadPDF from '../components/builder/DownloadPDF';
import Spinner from '../components/Spinner';
import { getResume, getErrorMessage } from '../services/resumeService';
import { useToast } from '../context/ToastContext';

// Full-page resume preview with PDF download.
export default function ResumePreview() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [error, setError] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    getResume(id)
      .then(setResume)
      .catch((err) => {
        toast(getErrorMessage(err), 'error');
        setError(getErrorMessage(err));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (error) {
    return (
      <div className="card card-custom p-5 text-center">
        <i className="bi bi-exclamation-triangle text-danger" style={{ fontSize: '2rem' }}></i>
        <h6 className="fw-bold mt-3">{error}</h6>
        <Link to="/dashboard/resumes" className="btn btn-navy mt-3 px-4">
          Back to My Resumes
        </Link>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner label="Loading preview…" />
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3 no-print">
        <Link to={`/dashboard/resumes/${id}`} className="btn btn-outline-navy btn-sm">
          <i className="bi bi-pencil me-1"></i>Back to editor
        </Link>
        <h5 className="fw-bold text-navy mb-0">{resume.title}</h5>
        <span className="badge bg-navy text-capitalize">{resume.selectedTemplate} template</span>
        <div className="ms-auto" style={{ width: 220 }}>
          <DownloadPDF resume={resume} />
        </div>
      </div>

      <LivePreview resume={resume} />
    </div>
  );
}
