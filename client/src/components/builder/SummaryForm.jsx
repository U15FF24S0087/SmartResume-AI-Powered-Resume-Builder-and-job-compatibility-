import { SectionCard } from './fields.jsx';

const LIMIT = 2000;

export default function SummaryForm({ summary, onChange }) {
  return (
    <SectionCard
      icon="bi-text-left"
      title="Professional Summary"
      count={0}
      actions={
        <span
          className={`badge ${summary.length > LIMIT * 0.9 ? 'bg-danger' : 'bg-light text-secondary border'}`}
        >
          {summary.length}/{LIMIT}
        </span>
      }
    >
      <textarea
        className="form-control"
        rows={5}
        maxLength={LIMIT}
        placeholder="Write 3–5 sentences about who you are, your strongest skills and what you bring to a role."
        value={summary || ''}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="form-text">
        Tip: mention your years of experience, key technologies and one measurable achievement.
      </div>
    </SectionCard>
  );
}

