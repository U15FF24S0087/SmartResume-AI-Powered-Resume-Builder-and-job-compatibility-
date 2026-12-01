import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import PersonalInfoForm from '../components/builder/PersonalInfoForm';
import SummaryForm from '../components/builder/SummaryForm';
import EducationForm from '../components/builder/EducationForm';
import SkillsForm from '../components/builder/SkillsForm';
import ProjectsForm from '../components/builder/ProjectsForm';
import InternshipForm from '../components/builder/InternshipForm';
import ExperienceForm from '../components/builder/ExperienceForm';
import CertificationsForm from '../components/builder/CertificationsForm';
import AchievementsForm from '../components/builder/AchievementsForm';
import SectionManager from '../components/builder/SectionManager';
import LivePreview from '../components/builder/LivePreview';
import DownloadPDF from '../components/builder/DownloadPDF';
import Spinner from '../components/Spinner';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../context/ToastContext';
import {
  getResume,
  updateResume,
  updateSections,
  updateTemplate,
  deleteResume,
  getErrorMessage,
} from '../services/resumeService';
import { TEMPLATES } from '../utils/sections';

const AUTOSAVE_DELAY = 1500; // ms

export default function ResumeBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [resume, setResume] = useState(null);
  const [snapshot, setSnapshot] = useState(''); // last saved JSON
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const timerRef = useRef(null);

  // ---------- load ----------
  useEffect(() => {
    setLoading(true);
    getResume(id)
      .then((r) => {
        setResume(r);
        setSnapshot(JSON.stringify(r));
      })
      .catch((err) => {
        toast(getErrorMessage(err), 'error');
        navigate('/dashboard/resumes');
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const current = JSON.stringify(resume || {});
  const dirty = !!resume && current !== snapshot;

  // ---------- save ----------
  const doSave = useCallback(async () => {
    if (!resume || !dirty) return;
    setSaving(true);
    setSaveError(false);
    try {
      const updated = await updateResume(id, resume);
      // Merge server ids (new entries get _id) without re-triggering save
      const merged = { ...resume, ...updated };
      setSnapshot(JSON.stringify(merged));
      setResume((r) => ({ ...r, ...updated }));
      setSaveError(false);
    } catch (err) {
      setSaveError(true);
      toast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, resume, dirty]);

  // Debounced autosave whenever the resume changes
  useEffect(() => {
    if (!resume || !dirty || saving) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      doSave();
    }, AUTOSAVE_DELAY);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- local updates ----------
  const patch = (partial) => setResume((r) => ({ ...r, ...partial }));

  const onSectionsChange = async (sectionOrder, hiddenSections) => {
    const optimistic = { ...resume, sectionOrder, hiddenSections };
    setResume(optimistic);
    try {
      const res = await updateSections(id, sectionOrder, hiddenSections);
      setSnapshot(JSON.stringify({ ...optimistic, sectionOrder: res.sectionOrder, hiddenSections: res.hiddenSections }));
      return true;
    } catch (err) {
      toast(getErrorMessage(err), 'error');
      return false;
    }
  };

  const onTemplateChange = async (templateId) => {
    if (templateId === resume.selectedTemplate) return;
    patch({ selectedTemplate: templateId });
    try {
      await updateTemplate(id, templateId);
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    }
  };

  const handleDelete = async () => {
    setConfirmDelete(false);
    try {
      await deleteResume(id);
      toast('Resume deleted');
      navigate('/dashboard/resumes');
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner size="lg" label="Loading resume…" />
      </div>
    );
  }

  if (!resume) return null;

  const statusBadge = saving ? (
    <span className="badge bg-info text-dark">Saving…</span>
  ) : saveError ? (
    <span className="badge bg-danger">Save failed</span>
  ) : dirty ? (
    <span className="badge bg-warning text-dark">Unsaved changes</span>
  ) : (
    <span className="badge bg-success">All changes saved</span>
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <Link to="/dashboard/resumes" className="btn btn-outline-navy btn-sm">
          <i className="bi bi-arrow-left"></i>
        </Link>
        <input
          className="form-control form-control-sm fw-bold"
          style={{ maxWidth: 280 }}
          value={resume.title || ''}
          onChange={(e) => patch({ title: e.target.value })}
          placeholder="Resume title"
        />
        {statusBadge}
        <select
          className="form-select form-select-sm"
          style={{ maxWidth: 180 }}
          value={resume.status}
          onChange={(e) => patch({ status: e.target.value })}
          title="Resume status"
        >
          <option value="draft">Draft</option>
          <option value="complete">Complete</option>
        </select>
        <div className="ms-auto d-flex gap-2">
          <button
            className="btn btn-navy btn-sm px-3"
            onClick={doSave}
            disabled={saving || !dirty}
          >
            <i className="bi bi-save me-1"></i>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            className="btn btn-outline-danger btn-sm px-3"
            onClick={() => setConfirmDelete(true)}
          >
            <i className="bi bi-trash me-1"></i>Delete
          </button>
        </div>
      </div>

      {/* Editor layout */}
      <div className="row g-3">
        {/* LEFT: forms */}
        <div className="col-xl-7">
          <PersonalInfoForm
            details={resume.personalDetails || {}}
            onChange={(pd) => patch({ personalDetails: pd })}
          />
          <SummaryForm
            summary={resume.professionalSummary || ''}
            onChange={(s) => patch({ professionalSummary: s })}
          />
          <EducationForm
            education={resume.education}
            onChange={(v) => patch({ education: v })}
          />
          <SkillsForm
            skills={resume.technicalSkills}
            onChange={(v) => patch({ technicalSkills: v })}
          />
          <ProjectsForm
            projects={resume.projects}
            onChange={(v) => patch({ projects: v })}
          />
          <InternshipForm
            internships={resume.internships}
            onChange={(v) => patch({ internships: v })}
          />
          <ExperienceForm
            workExperience={resume.workExperience}
            onChange={(v) => patch({ workExperience: v })}
          />
          <CertificationsForm
            certifications={resume.certifications}
            onChange={(v) => patch({ certifications: v })}
          />
          <AchievementsForm
            achievements={resume.achievements}
            onChange={(v) => patch({ achievements: v })}
          />
        </div>

        {/* RIGHT: sections manager + template + live preview */}
        <div className="col-xl-5">
          <div className="builder-preview-col">
            <div className="mb-3">
              <SectionManager
                order={resume.sectionOrder || []}
                hidden={resume.hiddenSections || []}
                onChange={onSectionsChange}
              />
            </div>

            <div className="card card-custom p-3 mb-3">
              <span className="fw-bold text-navy small mb-2 d-block">
                <i className="bi bi-palette me-1"></i>Template
              </span>
              <div className="d-flex flex-wrap gap-1 mb-2">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    className={`btn btn-sm ${
                      resume.selectedTemplate === t.id ? 'btn-navy' : 'btn-outline-navy'
                    }`}
                    onClick={() => onTemplateChange(t.id)}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
              <p className="text-secondary mb-0" style={{ fontSize: '.78rem' }}>
                Switching templates keeps all your data.
              </p>
            </div>

            <LivePreview resume={resume} />

            <div className="mt-3 d-flex gap-2">
              <div className="flex-grow-1">
                <DownloadPDF resume={resume} />
              </div>
              <Link
                to={`/dashboard/resumes/${id}/preview`}
                className="btn btn-outline-navy px-3"
                title="Open full-page preview"
              >
                <i className="bi bi-arrows-fullscreen"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        show={confirmDelete}
        title="Delete this resume?"
        message={`"${resume.title}" and its analysis history will be permanently removed. This cannot be undone.`}
        confirmLabel="Delete permanently"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}
