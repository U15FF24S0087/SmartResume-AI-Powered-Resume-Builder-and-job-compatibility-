import { Field, SectionCard } from './fields.jsx';

export default function InternshipForm({ internships, onChange }) {
  const list = internships || [];

  const set = (i, key, value) => {
    const next = [...list];
    next[i] = { ...next[i], [key]: value };
    onChange(next);
  };
  const remove = (i) => onChange(list.filter((_, x) => x !== i));
  const add = () =>
    onChange([
      ...list,
      { company: '', role: '', startDate: '', endDate: '', responsibilities: '', techStack: [] },
    ]);

  return (
    <SectionCard
      icon="bi-briefcase"
      title="Internship Experience"
      count={list.length}
      actions={
        <button className="btn btn-navy btn-sm" onClick={add}>
          <i className="bi bi-plus-lg me-1"></i>Add
        </button>
      }
    >
      {list.length === 0 && (
        <p className="text-secondary small mb-0">Add internships — valuable for freshers and students.</p>
      )}
      {list.map((n, i) => (
        <div className="border rounded-3 p-3 mb-2 position-relative" key={n._id || `new-${i}`}>
          <button
            className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
            style={{ zIndex: 1 }}
            onClick={() => remove(i)}
          >
            <i className="bi bi-trash"></i>
          </button>
          <div className="row g-3">
            <Field label="Company" value={n.company} onChange={(v) => set(i, 'company', v)} placeholder="Acme Pvt Ltd" />
            <Field label="Internship Role" value={n.role} onChange={(v) => set(i, 'role', v)} placeholder="SDE Intern" />
            <Field label="Start Date" value={n.startDate} onChange={(v) => set(i, 'startDate', v)} placeholder="Jun 2025" />
            <Field label="End Date" value={n.endDate} onChange={(v) => set(i, 'endDate', v)} placeholder="Aug 2025" />
            <Field
              label="Technologies (comma separated)"
              value={(n.techStack || []).join(', ')}
              onChange={(v) =>
                set(i, 'techStack', v.split(',').map((t) => t.trim()).filter(Boolean))
              }
              placeholder="Node.js, Express"
            />
            <div className="col-12">
              <Field
                label="Responsibilities (one bullet per line)"
                rows={3}
                value={n.responsibilities}
                onChange={(v) => set(i, 'responsibilities', v)}
                placeholder="Built REST APIs for the billing module…"
              />
            </div>
          </div>
        </div>
      ))}
    </SectionCard>
  );
}

