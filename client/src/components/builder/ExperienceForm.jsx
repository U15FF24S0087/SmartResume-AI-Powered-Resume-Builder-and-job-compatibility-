import { Field, SectionCard } from './fields.jsx';

export default function ExperienceForm({ workExperience, onChange }) {
  const list = workExperience || [];

  const set = (i, key, value) => {
    const next = [...list];
    next[i] = { ...next[i], [key]: value };
    onChange(next);
  };
  const remove = (i) => onChange(list.filter((_, x) => x !== i));
  const add = () =>
    onChange([
      ...list,
      {
        company: '',
        jobTitle: '',
        employmentType: 'full-time',
        startDate: '',
        endDate: '',
        current: false,
        responsibilities: '',
        achievements: [],
      },
    ]);

  return (
    <SectionCard
      icon="bi-buildings"
      title="Work Experience"
      count={list.length}
      actions={
        <button className="btn btn-navy btn-sm" onClick={add}>
          <i className="bi bi-plus-lg me-1"></i>Add
        </button>
      }
    >
      {list.length === 0 && (
        <p className="text-secondary small mb-0">Add your jobs. Freshers can leave this empty.</p>
      )}
      {list.map((w, i) => (
        <div className="border rounded-3 p-3 mb-2 position-relative" key={w._id || `new-${i}`}>
          <button
            className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
            style={{ zIndex: 1 }}
            onClick={() => remove(i)}
          >
            <i className="bi bi-trash"></i>
          </button>
          <div className="row g-3">
            <Field label="Company" value={w.company} onChange={(v) => set(i, 'company', v)} placeholder="TechCorp India" />
            <Field label="Job Title" value={w.jobTitle} onChange={(v) => set(i, 'jobTitle', v)} placeholder="Software Engineer" />
            <div className="col-md-6">
              <label className="form-label small fw-semibold">Employment Type</label>
              <select
                className="form-select form-select-sm"
                value={w.employmentType || ''}
                onChange={(e) => set(i, 'employmentType', e.target.value)}
              >
                <option value="">Select…</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>
            <div className="col-md-6 d-flex align-items-end gap-3">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id={`current-${i}`}
                  checked={!!w.current}
                  onChange={(e) => set(i, 'current', e.target.checked)}
                />
                <label className="form-check-label small" htmlFor={`current-${i}`}>
                  Currently working here
                </label>
              </div>
            </div>
            <Field label="Start Date" value={w.startDate} onChange={(v) => set(i, 'startDate', v)} placeholder="Jul 2022" />
            <Field
              label="End Date"
              value={w.endDate}
              onChange={(v) => set(i, 'endDate', v)}
              placeholder={w.current ? 'Present' : 'Mar 2024'}
            />
            <div className="col-12">
              <Field
                label="Responsibilities (one bullet per line)"
                rows={3}
                value={w.responsibilities}
                onChange={(v) => set(i, 'responsibilities', v)}
                placeholder="Owned the payments microservice…"
              />
            </div>
            <div className="col-12">
              <Field
                label="Achievements (one per line)"
                rows={2}
                value={(w.achievements || []).join('\n')}
                onChange={(v) =>
                  set(
                    i,
                    'achievements',
                    v.split('\n').map((t) => t.trim()).filter(Boolean)
                  )
                }
                placeholder="Promoted within a year&#10;Reduced API latency by 40%"
              />
            </div>
          </div>
        </div>
      ))}
    </SectionCard>
  );
}

