import {
  ModernTemplate,
  ProfessionalTemplate,
  MinimalTemplate,
  FresherTemplate,
  TechnicalTemplate,
} from '../templates';

// Renders the resume with the selected template inside an A4 sheet.
// id="print-root" is the subtree the print CSS keeps visible for PDF.
export default function LivePreview({ resume, printRoot = true }) {
  const tpl = resume?.selectedTemplate || 'modern';

  const Template = {
    modern: ModernTemplate,
    professional: ProfessionalTemplate,
    minimal: MinimalTemplate,
    fresher: FresherTemplate,
    technical: TechnicalTemplate,
  }[tpl] || ModernTemplate;

  if (!resume) return null;

  return (
    <div className="preview-frame" id={printRoot ? 'print-root' : undefined}>
      <div className="preview-sheet">
        <Template resume={resume} />
      </div>
    </div>
  );
}
