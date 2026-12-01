import { ContactLine, SectionBody } from './shared.jsx';
import { visibleSections } from '../../utils/sections';

// Technical Developer: two-column layout.
// Left rail: skills, links; Right: experience, projects, etc.
export default function TechnicalTemplate({ resume }) {
  const d = resume.personalDetails || {};
  const all = visibleSections(resume).filter((s) => s.id !== 'personal');

  const leftSections = all.filter((s) =>
    ['technicalSkills', 'certifications', 'achievements'].includes(s.id)
  );
  const rightSections = all.filter((s) =>
    !['technicalSkills', 'certifications', 'achievements'].includes(s.id)
  );

  return (
    <div className="resume-doc tpl-technical">
      <header className="rt-header tpl-technical-header">
        <div>
          <h1 className="rt-name">{d.fullName || 'Your Name'}</h1>
          {d.professionalTitle && <div className="rt-title">{d.professionalTitle}</div>}
        </div>
        <ContactLine details={d} />
      </header>

      <div className="tpl-technical-body">
        {/* Left sidebar */}
        <div className="tpl-technical-left">
          {leftSections.map((s) => (
            <section className="rt-section" key={s.id}>
              <h2 className="rt-section-head tpl-technical-head">{s.label}</h2>
              <SectionBody id={s.id} resume={resume} />
            </section>
          ))}
        </div>

        {/* Main column */}
        <div className="tpl-technical-right">
          {rightSections.map((s) => (
            <section className="rt-section" key={s.id}>
              <h2 className="rt-section-head tpl-technical-head">{s.label}</h2>
              <SectionBody id={s.id} resume={resume} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

