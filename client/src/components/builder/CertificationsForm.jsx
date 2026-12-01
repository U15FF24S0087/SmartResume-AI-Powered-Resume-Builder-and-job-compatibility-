import { Field, SectionCard } from './fields.jsx';

export default function CertificationsForm({ certifications, onChange }) {
  const list = certifications || [];

  const set = (i, key, value) => {
    const next = [...list];
    next[i] = { ...next[i], [key]: value };
    onChange(next);
  };
  const remove = (i) => onChange(list.filter((_, x) => x !== i));
  const add = () =>
    onChange([
      ...list,
      { name: '', organization: '', issueDate: '', credentialId: '', credentialUrl: '' },
    ]);

  return (
    <SectionCard
      icon="bi-patch-check"
      title="Certifications"
      count={list.length}
      actions={
        <button className="btn btn-navy btn-sm" onClick={add}>
          <i className="bi bi-plus-lg me-1"></i>Add
        </button>
      }
    >
      {list.length === 0 && (
        <p className="text-secondary small mb-0">Add certifications like AWS, Google or NPTEL courses.</p>
      )}
      {list.map((c, i) => (
        <div className="border rounded-3 p-3 mb-2 position-relative" key={c._id || `new-${i}`}>
          <button
            className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
            style={{ zIndex: 1 }}
            onClick={() => remove(i)}
          >
            <i className="bi bi-trash"></i>
          </button>
          <div className="row g-3">
            <Field label="Certification Name" value={c.name} onChange={(v) => set(i, 'name', v)} placeholder="AWS Solutions Architect Associate" />
            <Field label="Issuing Organization" value={c.organization} onChange={(v) => set(i, 'organization', v)} placeholder="Amazon Web Services" />
            <Field label="Issue Date" value={c.issueDate} onChange={(v) => set(i, 'issueDate', v)} placeholder="Mar 2025" />
            <Field label="Credential ID" value={c.credentialId} onChange={(v) => set(i, 'credentialId', v)} placeholder="ABC-123-456" />
            <Field
              label="Credential URL"
              value={c.credentialUrl}
              onChange={(v) => set(i, 'credentialUrl', v)}
              placeholder="https://credly.com/badges/…"
            />
          </div>
        </div>
      ))}
    </SectionCard>
  );
}

