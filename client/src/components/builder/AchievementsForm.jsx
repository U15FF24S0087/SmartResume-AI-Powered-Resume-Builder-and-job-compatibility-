import { Field, SectionCard } from './fields.jsx';

export default function AchievementsForm({ achievements, onChange }) {
  const list = achievements || [];

  const set = (i, key, value) => {
    const next = [...list];
    next[i] = { ...next[i], [key]: value };
    onChange(next);
  };
  const remove = (i) => onChange(list.filter((_, x) => x !== i));
  const add = () => onChange([...list, { title: '', description: '', date: '' }]);

  return (
    <SectionCard
      icon="bi-trophy"
      title="Achievements"
      count={list.length}
      actions={
        <button className="btn btn-navy btn-sm" onClick={add}>
          <i className="bi bi-plus-lg me-1"></i>Add
        </button>
      }
    >
      {list.length === 0 && (
        <p className="text-secondary small mb-0">
          Add hackathon wins, awards, scholarships, publications…
        </p>
      )}
      {list.map((a, i) => (
        <div className="border rounded-3 p-3 mb-2 position-relative" key={a._id || `new-${i}`}>
          <button
            className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
            style={{ zIndex: 1 }}
            onClick={() => remove(i)}
          >
            <i className="bi bi-trash"></i>
          </button>
          <div className="row g-3">
            <Field label="Achievement Title" value={a.title} onChange={(v) => set(i, 'title', v)} placeholder="Smart India Hackathon – Winner" />
            <Field label="Date" value={a.date} onChange={(v) => set(i, 'date', v)} placeholder="Sep 2025" />
            <div className="col-12">
              <Field
                label="Description"
                rows={2}
                value={a.description}
                onChange={(v) => set(i, 'description', v)}
                placeholder="1st place among 200 teams for an AI-based accessibility solution."
              />
            </div>
          </div>
        </div>
      ))}
    </SectionCard>
  );
}

