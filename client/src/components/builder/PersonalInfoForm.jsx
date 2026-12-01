import { Field, SectionCard } from './fields.jsx';

export default function PersonalInfoForm({ details, onChange }) {
  const set = (key, value) => onChange({ ...details, [key]: value });

  return (
    <SectionCard icon="bi-person-badge" title="Personal Information">
      <div className="row g-3">
        <Field label="Full Name" value={details.fullName} onChange={(v) => set('fullName', v)} placeholder="Priya Sharma" />
        <Field label="Professional Title" value={details.professionalTitle} onChange={(v) => set('professionalTitle', v)} placeholder="Full Stack Developer" />
        <Field label="Email" type="email" value={details.email} onChange={(v) => set('email', v)} placeholder="you@example.com" />
        <Field label="Phone" value={details.phone} onChange={(v) => set('phone', v)} placeholder="+91 98765 43210" />
        <Field label="Location" value={details.location} onChange={(v) => set('location', v)} placeholder="Bengaluru, India" />
        <Field label="LinkedIn URL" value={details.linkedin} onChange={(v) => set('linkedin', v)} placeholder="https://linkedin.com/in/you" />
        <Field label="GitHub URL" value={details.github} onChange={(v) => set('github', v)} placeholder="https://github.com/you" />
        <Field label="Portfolio URL" value={details.portfolio} onChange={(v) => set('portfolio', v)} placeholder="https://yourportfolio.dev" />
      </div>
    </SectionCard>
  );
}

