// Single-column template shell used by Modern, Professional, Minimal
// and Fresher. Layout differences come from the wrapper class + header
// renderer each template passes in.
import { ContactLine, SectionBody } from './shared.jsx';
import { visibleSections } from '../../utils/sections';

export default function BaseTemplate({ resume, className, renderHeader, headClass }) {
  const d = resume.personalDetails || {};
  const sections = visibleSections(resume).filter((s) => s.id !== 'personal');

  return (
    <div className={`resume-doc ${className}`}>
      {renderHeader ? (
        renderHeader(d)
      ) : (
        <header className="rt-header">
          <h1 className="rt-name">{d.fullName || 'Your Name'}</h1>
          {d.professionalTitle && <div className="rt-title">{d.professionalTitle}</div>}
          <ContactLine details={d} />
        </header>
      )}

      <div className="rt-body">
        {sections.map((s) => (
          <section className="rt-section" key={s.id}>
            <h2 className={`rt-section-head ${headClass || ''}`}>{s.label}</h2>
            <SectionBody id={s.id} resume={resume} />
          </section>
        ))}
      </div>
    </div>
  );
}

