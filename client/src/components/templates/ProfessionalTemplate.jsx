import BaseTemplate from './BaseTemplate';
import { ContactLine } from './shared.jsx';

// Professional: centered, serif, corporate.
export default function ProfessionalTemplate({ resume }) {
  return (
    <BaseTemplate
      resume={resume}
      className="tpl-professional"
      renderHeader={(d) => (
        <header className="rt-header tpl-professional-header">
          <h1 className="rt-name">{d.fullName || 'Your Name'}</h1>
          {d.professionalTitle && <div className="rt-title">{d.professionalTitle}</div>}
          <ContactLine details={d} />
        </header>
      )}
    />
  );
}

