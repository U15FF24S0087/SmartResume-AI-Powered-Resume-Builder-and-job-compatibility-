import { Field, SectionCard } from './fields.jsx';

export default function ProjectsForm({ projects, onChange }) {
  const list = projects || [];

  const set = (i, key, value) => {
    const next = [...list];
    next[i] = { ...next[i], [key]: value };
    onChange(next);
  };
  const remove = (i) => onChange(list.filter((_, x) => x !== i));
  const add = () =>
    onChange([
      ...list,
      { title: '', techStack: [], description: '', githubUrl: '', duration: '' },
    ]);

  return (
    <SectionCard
      icon="bi-kanban"
      title="Projects"
      count={list.length}
      actions={
        <button className="btn btn-navy btn-sm" onClick={add}>
          <i className="bi bi-plus-lg me-1"></i>Add
        </button>
      }
    >
      {list.length === 0 && (
        <p className="text-secondary small mb-0">Add academic, personal or professional projects.</p>
      )}
      {list.map((p, i) => (
        <div className="border rounded-3 p-3 mb-2 position-relative" key={p._id || `new-${i}`}>
          <button
            className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
            style={{ zIndex: 1 }}
            onClick={() => remove(i)}
          >
            <i className="bi bi-trash"></i>
          </button>
          <div className="row g-3">
            <Field label="Project Title" value={p.title} onChange={(v) => set(i, 'title', v)} placeholder="SmartResume Builder" />
            <Field label="Duration" value={p.duration} onChange={(v) => set(i, 'duration', v)} placeholder="Jan 2026 – Mar 2026" />
            <Field
              label="GitHub URL"
              value={p.githubUrl}
              onChange={(v) => set(i, 'githubUrl', v)}
              placeholder="https://github.com/you/project"
            />
            <Field
              label="Technologies (comma separated)"
              value={(p.techStack || []).join(', ')}
              onChange={(v) =>
                set(
                  i,
                  'techStack',
                  v.split(',').map((t) => t.trim()).filter(Boolean)
                )
              }
              placeholder="React, Node.js, MongoDB"
            />
            <div className="col-12">
              <Field
                label="Description"
                rows={3}
                value={p.description}
                onChange={(v) => set(i, 'description', v)}
                placeholder="What it does, your role, key results. Use one bullet per line."
              />
            </div>
          </div>
        </div>
      ))}
    </SectionCard>
  );
}

