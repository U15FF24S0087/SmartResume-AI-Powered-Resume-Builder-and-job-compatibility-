// Shared building blocks for all five templates.
// Markup is neutral; each template's wrapper class restyles it via CSS.

export const lines = (text) =>
  (text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

export const dateRange = (start, end, current) => {
  if (current) return `${start || ''} – Present`;
  if (!start && !end) return '';
  return [start, end].filter(Boolean).join(' – ');
};

// Contact line: shows only the fields that are filled in.
export const ContactLine = ({ details }) => {
  const items = [
    details.email && { icon: 'bi-envelope', text: details.email },
    details.phone && { icon: 'bi-telephone', text: details.phone },
    details.location && { icon: 'bi-geo-alt', text: details.location },
    details.linkedin && { icon: 'bi-linkedin', text: details.linkedin.replace(/^https?:\/\//, '') },
    details.github && { icon: 'bi-github', text: details.github.replace(/^https?:\/\//, '') },
    details.portfolio && { icon: 'bi-globe2', text: details.portfolio.replace(/^https?:\/\//, '') },
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="rt-contact">
      {items.map((it, i) => (
        <span className="rt-contact-item" key={i}>
          <i className={`bi ${it.icon}`}></i>
          <span className="rt-contact-text">{it.text}</span>
        </span>
      ))}
    </div>
  );
};

// The body of every section type, rendered with template-agnostic classes.
export const SectionBody = ({ id, resume }) => {
  const d = resume.personalDetails || {};

  switch (id) {
    case 'personal':
      return null; // personal is always part of the template header

    case 'summary':
      return <p className="rt-summary">{resume.professionalSummary}</p>;

    case 'education':
      return (
        <div className="rt-stack">
          {(resume.education || []).map((e, i) => (
            <div className="rt-entry" key={e._id || i}>
              <div className="rt-entry-head">
                <span className="rt-entry-title">
                  {e.degree}
                  {e.specialization ? ` — ${e.specialization}` : ''}
                </span>
                <span className="rt-entry-date">
                  {[e.startYear, e.endYear].filter(Boolean).join(' – ')}
                </span>
              </div>
              <div className="rt-entry-sub">{e.institution}{e.grade ? ` · ${e.grade}` : ''}</div>
              {e.description && <p className="rt-entry-desc">{e.description}</p>}
            </div>
          ))}
        </div>
      );

    case 'technicalSkills': {
      const skills = resume.technicalSkills || [];
      const groups = {};
      skills.forEach((s) => {
        const cat = s.category || 'other';
        (groups[cat] = groups[cat] || []).push(s.name);
      });
      const labels = {
        language: 'Programming Languages',
        framework: 'Frameworks & Libraries',
        database: 'Databases',
        tool: 'Tools & Platforms',
        other: 'Other',
      };
      return (
        <div className="rt-skill-groups">
          {Object.entries(groups).map(([cat, names]) => (
            <div className="rt-skill-row" key={cat}>
              <span className="rt-skill-cat">{labels[cat] || cat}</span>
              <span className="rt-skill-names">{names.join(', ')}</span>
            </div>
          ))}
        </div>
      );
    }

    case 'projects':
      return (
        <div className="rt-stack">
          {(resume.projects || []).map((p, i) => (
            <div className="rt-entry" key={p._id || i}>
              <div className="rt-entry-head">
                <span className="rt-entry-title">{p.title}</span>
                {(p.duration || p.githubUrl) && (
                  <span className="rt-entry-date">
                    {p.duration}
                    {p.duration && p.githubUrl ? ' · ' : ''}
                    {p.githubUrl && (
                      <a href={p.githubUrl} className="rt-link">
                        GitHub
                      </a>
                    )}
                  </span>
                )}
              </div>
              {p.techStack?.length > 0 && (
                <div className="rt-chips">
                  {p.techStack.map((t, j) => (
                    <span className="rt-chip" key={j}>{t}</span>
                  ))}
                </div>
              )}
              {p.description && <p className="rt-entry-desc">{p.description}</p>}
            </div>
          ))}
        </div>
      );

    case 'internships':
      return (
        <div className="rt-stack">
          {(resume.internships || []).map((n, i) => (
            <div className="rt-entry" key={n._id || i}>
              <div className="rt-entry-head">
                <span className="rt-entry-title">
                  {n.role}
                  {n.company ? ` · ${n.company}` : ''}
                </span>
                <span className="rt-entry-date">{dateRange(n.startDate, n.endDate, false)}</span>
              </div>
              {n.techStack?.length > 0 && (
                <div className="rt-chips">
                  {n.techStack.map((t, j) => (
                    <span className="rt-chip" key={j}>{t}</span>
                  ))}
                </div>
              )}
              {n.responsibilities && (
                <ul className="rt-bullets">
                  {lines(n.responsibilities).map((l, j) => (
                    <li key={j}>{l}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      );

    case 'workExperience':
      return (
        <div className="rt-stack">
          {(resume.workExperience || []).map((w, i) => (
            <div className="rt-entry" key={w._id || i}>
              <div className="rt-entry-head">
                <span className="rt-entry-title">
                  {w.jobTitle}
                  {w.company ? ` · ${w.company}` : ''}
                </span>
                <span className="rt-entry-date">
                  {dateRange(w.startDate, w.endDate, w.current)}
                  {w.employmentType ? ` · ${w.employmentType}` : ''}
                </span>
              </div>
              {w.responsibilities && (
                <ul className="rt-bullets">
                  {lines(w.responsibilities).map((l, j) => (
                    <li key={j}>{l}</li>
                  ))}
                </ul>
              )}
              {w.achievements?.filter(Boolean).length > 0 && (
                <ul className="rt-bullets rt-achievements">
                  {w.achievements.filter(Boolean).map((a, j) => (
                    <li key={j}>
                      <i className="bi bi-award"></i> {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      );

    case 'certifications':
      return (
        <div className="rt-stack">
          {(resume.certifications || []).map((c, i) => (
            <div className="rt-entry" key={c._id || i}>
              <div className="rt-entry-head">
                <span className="rt-entry-title">{c.name}</span>
                {c.issueDate && <span className="rt-entry-date">{c.issueDate}</span>}
              </div>
              {(c.organization || c.credentialId) && (
                <div className="rt-entry-sub">
                  {[c.organization, c.credentialId && `ID: ${c.credentialId}`]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              )}
              {c.credentialUrl && (
                <a href={c.credentialUrl} className="rt-link rt-entry-desc">
                  Verify credential
                </a>
              )}
            </div>
          ))}
        </div>
      );

    case 'achievements':
      return (
        <div className="rt-stack">
          {(resume.achievements || []).map((a, i) => (
            <div className="rt-entry" key={a._id || i}>
              <div className="rt-entry-head">
                <span className="rt-entry-title">{a.title}</span>
                {a.date && <span className="rt-entry-date">{a.date}</span>}
              </div>
              {a.description && <p className="rt-entry-desc">{a.description}</p>}
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
};
