import { useState } from 'react';
import { SectionCard } from './fields.jsx';

const CATEGORIES = [
  { value: 'language', label: 'Programming Language' },
  { value: 'framework', label: 'Framework / Library' },
  { value: 'database', label: 'Database' },
  { value: 'tool', label: 'Tool / Platform' },
  { value: 'other', label: 'Other' },
];

const CAT_BADGE = {
  language: 'bg-primary-subtle text-primary',
  framework: 'bg-success-subtle text-success',
  database: 'bg-warning-subtle text-warning-emphasis',
  tool: 'bg-info-subtle text-info',
  other: 'bg-secondary-subtle text-secondary',
};

export default function SkillsForm({ skills, onChange }) {
  const list = skills || [];
  const [name, setName] = useState('');
  const [category, setCategory] = useState('language');

  const add = () => {
    const clean = name.trim();
    if (!clean) return;
    if (list.some((s) => s.name.toLowerCase() === clean.toLowerCase())) {
      setName('');
      return; // no duplicates
    }
    onChange([...list, { name: clean, category }]);
    setName('');
  };

  const remove = (i) => onChange(list.filter((_, x) => x !== i));
  const changeCategory = (i, cat) => {
    const next = [...list];
    next[i] = { ...next[i], category: cat };
    onChange(next);
  };

  return (
    <SectionCard icon="bi-braces" title="Technical Skills" count={list.length}>
      <div className="d-flex gap-2 mb-3">
        <input
          className="form-control form-control-sm"
          placeholder="e.g. React, MongoDB, Git…"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
        />
        <select
          className="form-select form-select-sm"
          style={{ maxWidth: 200 }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <button className="btn btn-navy btn-sm px-3" onClick={add}>
          <i className="bi bi-plus-lg"></i>
        </button>
      </div>

      {list.length === 0 && (
        <p className="text-secondary small mb-0">Add skills one by one; they are grouped by category in the resume.</p>
      )}

      <div className="d-flex flex-wrap gap-2">
        {list.map((s, i) => (
          <div className="input-group input-group-sm" style={{ width: 'auto' }} key={s._id || s.name}>
            <span className={`badge rounded-start border ${CAT_BADGE[s.category] || CAT_BADGE.other}`}>
              {s.name}
            </span>
            <select
              className="form-select form-select-sm"
              style={{ maxWidth: 110 }}
              value={s.category}
              onChange={(e) => changeCategory(i, e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label.split(' ')[0]}
                </option>
              ))}
            </select>
            <button className="btn btn-outline-danger" onClick={() => remove(i)} title="Remove skill">
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

