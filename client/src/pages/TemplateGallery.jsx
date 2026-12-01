import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TemplateCard from '../components/TemplateCard';
import Spinner from '../components/Spinner';
import { useToast } from '../context/ToastContext';
import { SAMPLE_RESUME } from '../utils/sampleResume';
import { TEMPLATES } from '../utils/sections';
import LivePreview from '../components/builder/LivePreview';
import {
  listResumes,
  createResume,
  updateTemplate,
  getErrorMessage,
} from '../services/resumeService';

export default function TemplateGallery() {
  const [resumes, setResumes] = useState(null);
  const [selected, setSelected] = useState(''); // resume to apply to
  const [preview, setPreview] = useState(null); // template being previewed
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => {
    listResumes()
      .then((list) => {
        setResumes(list);
        const from = params.get('resume');
        if (from && list.some((r) => r._id === from)) setSelected(from);
        else if (list.length > 0) setSelected(list[0]._id);
      })
      .catch((e) => toast(getErrorMessage(e), 'error'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const useTemplate = async (templateId) => {
    try {
      if (!resumes || resumes.length === 0 || selected === 'new') {
        // Create a fresh resume with this template
        const r = await createResume({ selectedTemplate: templateId });
        toast(`New resume started with the ${templateId} template`);
        navigate(`/dashboard/resumes/${r._id}`);
        return;
      }
      await updateTemplate(selected, templateId);
      toast(`${templateId} template applied`);
      navigate(`/dashboard/resumes/${selected}`);
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    }
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <h4 className="fw-bold text-navy mb-1">Resume Templates</h4>
          <p className="text-secondary small mb-0">
            Pick a design — switching later never loses your data.
          </p>
        </div>
        {resumes && resumes.length > 0 && (
          <div className="d-flex align-items-center gap-2">
            <label className="small fw-semibold text-secondary">Apply to:</label>
            <select
              className="form-select form-select-sm"
              style={{ maxWidth: 260 }}
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
            >
              {resumes.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.title}
                </option>
              ))}
              <option value="new">➕ New resume…</option>
            </select>
          </div>
        )}
      </div>

      {!resumes ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner label="Loading templates…" />
        </div>
      ) : (
        <div className="row g-4">
          {TEMPLATES.map((t) => (
            <TemplateCard
              key={t.id}
              template={t}
              onPreview={() => setPreview(t.id)}
              onUse={() => useTemplate(t.id)}
            />
          ))}
        </div>
      )}

      {/* Preview modal with sample data (clearly labelled) */}
      {preview && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(11,31,58,0.6)' }}
          onClick={() => setPreview(null)}
        >
          <div
            className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0 rounded-4">
              <div className="modal-header">
                <h6 className="modal-title fw-bold text-navy">
                  {TEMPLATES.find((t) => t.id === preview)?.name} — preview
                  <span className="badge bg-info text-dark ms-2">sample data</span>
                </h6>
                <button className="btn-close" onClick={() => setPreview(null)} />
              </div>
              <div className="modal-body">
                <LivePreview
                  resume={{ ...SAMPLE_RESUME, selectedTemplate: preview }}
                  printRoot={false}
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline-secondary" onClick={() => setPreview(null)}>
                  Close
                </button>
                <button className="btn btn-navy" onClick={() => useTemplate(preview)}>
                  <i className="bi bi-check2-circle me-1"></i>Use this template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
