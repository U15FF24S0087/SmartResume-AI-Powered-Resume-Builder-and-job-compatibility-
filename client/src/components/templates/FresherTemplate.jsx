import { ContactLine, SectionBody } from './shared.jsx';
import { visibleSections } from '../../utils/sections';

// Fresher: blue accent, education/skills/projects/certifications first.
// The template reorders sections so fresher-relevant ones appear on top
// regardless of the user's saved order.
const FRESHER_ORDER = [
  'summary',
  'education',
  'technicalSkills',
  'projects',
  'internships',
  'certifications',
  'achievements',
  'workExperience',
];

export default function FresherTemplate({ resume }) {
  const d = resume.personalDetails || {};
  const all = visibleSections(resume).filter((s) => s.id !== 'personal');

  // Sort so fresher-preferred sections come first.
  const ordered = [...all].sort((a, b) => {
    const ia = FRESHER_ORDER.indexOf(a.id);
    const ib = FRESHER_ORDER.indexOf(b.id);
    if (ia === -1 && ib === -1) return 0;
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  return (
    <div className="resume-doc tpl-fresher">
      <header className="rt-header tpl-fresher-header">
        <div className="tpl-fresher-name-col">
          <h1 className="rt-name">{d.fullName || 'Your Name'}</h1>
          {d.professionalTitle && (
            <div className="rt-title">{d.professionalTitle}</div>
          )}
        </div>
        <ContactLine details={d} />
      </header>

      <div className="rt-body">
        {ordered.map((s) => (
          <section className="rt-section" key={s.id}>
            <h2 className="rt-section-head tpl-fresher-head">{s.label}</h2>
            <SectionBody id={s.id} resume={resume} />
          </section>
        ))}
      </div>
    </div>
  );
}

