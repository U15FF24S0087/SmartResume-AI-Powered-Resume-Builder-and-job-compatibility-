import BaseTemplate from './BaseTemplate';
import { ContactLine } from './shared.jsx';

// Modern: navy header band, teal accent underlines.
export default function ModernTemplate({ resume }) {
  return (
    <BaseTemplate
      resume={resume}
      className="tpl-modern"
      renderHeader={(d) => (
        <header className="rt-header tpl-modern-header">
          <h1 className="rt-name">{d.fullName || 'Your Name'}</h1>
          {d.professionalTitle && <div className="rt-title">{d.professionalTitle}</div>}
          <ContactLine details={d} />
        </header>
      )}
    />
  );
}

