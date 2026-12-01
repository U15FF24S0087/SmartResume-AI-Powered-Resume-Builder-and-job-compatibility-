import { Field, SectionCard } from './fields.jsx';

export default function EducationForm({ education, onChange }) {
  const list = education || [];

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
        degree: '',
        institution: '',
        specialization: '',
        startYear: '',
        endYear: '',
        grade: '',
        description: '',
      },
    ]);

  return (
    <SectionCard
      icon="bi-mortarboard"
      title="Education"
      count={list.length}
      actions={
        <button className="btn btn-navy btn-sm" onClick={add}>
          <i className="bi bi-plus-lg me-1"></i>Add
        </button>
      }
    >
      {list.length === 0 && (
        <p className="text-secondary small mb-0">Add your degrees and schooling.</p>
      )}
      {list.map((e, i) => (
        <div className="border rounded-3 p-3 mb-2 position-relative" key={e._id || `new-${i}`}>
          <button
            className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
            style={{ zIndex: 1 }}
            onClick={() => remove(i)}
            title="Delete this entry"
          >
            <i className="bi bi-trash"></i>
          </button>
          <div className="row g-3">
            <Field label="Degree" value={e.degree} onChange={(v) => set(i, 'degree', v)} placeholder="B.Tech" />
            <Field label="College / University" value={e.institution} onChange={(v) => set(i, 'institution', v)} placeholder="IIT Delhi" />
            <Field label="Specialization" value={e.specialization} onChange={(v) => set(i, 'specialization', v)} placeholder="Computer Science" />
            <Field label="Grade / Percentage" value={e.grade} onChange={(v) => set(i, 'grade', v)} placeholder="8.7 CGPA" />
            <Field label="Start Year" value={e.startYear} onChange={(v) => set(i, 'startYear', v)} placeholder="2018" />
            <Field label="End Year" value={e.endYear} onChange={(v) => set(i, 'endYear', v)} placeholder="2022" />
            <div className="col-12">
              <Field
                label="Description"
                rows={2}
                value={e.description}
                onChange={(v) => set(i, 'description', v)}
                placeholder="Relevant coursework, activities…"
              />
            </div>
          </div>
        </div>
      ))}
    </SectionCard>
  );
}

