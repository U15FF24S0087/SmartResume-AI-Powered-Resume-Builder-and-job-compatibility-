import { useState } from 'react';
import {
  ModernTemplate,
  ProfessionalTemplate,
  MinimalTemplate,
  FresherTemplate,
  TechnicalTemplate,
} from './templates';
import { SAMPLE_RESUME } from '../utils/sampleResume';

const Template = {
  modern: ModernTemplate,
  professional: ProfessionalTemplate,
  minimal: MinimalTemplate,
  fresher: FresherTemplate,
  technical: TechnicalTemplate,
};

// Gallery card: a real (scaled) render of the template with sample data
// plus Preview / Use actions.
export default function TemplateCard({ template, onPreview, onUse }) {
  const [hover, setHover] = useState(false);
  const TemplateComponent = Template[template.id];

  return (
    <div className="col-lg-4 col-md-6">
      <div
        className="card card-custom h-100 overflow-hidden"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* Thumbnail: scaled-down live render */}
        <div
          className="thumbnail-holder border-bottom"
          style={{ height: 240, background: '#e9eef4', overflow: 'hidden', position: 'relative' }}
        >
          <div
            style={{
              transform: hover ? 'scale(0.22)' : 'scale(0.20)',
              transformOrigin: 'top left',
              position: 'absolute',
              top: 8,
              left: 8,
              transition: 'transform 0.25s ease',
              boxShadow: '0 4px 16px rgba(11,31,58,0.25)',
              pointerEvents: 'none',
            }}
          >
            <TemplateComponent resume={{ ...SAMPLE_RESUME, selectedTemplate: template.id }} />
          </div>
        </div>

        <div className="card-body p-3 d-flex flex-column">
          <h6 className="fw-bold text-navy mb-1">
            <span
              className="d-inline-block rounded-circle me-2"
              style={{ width: 10, height: 10, background: template.accent }}
            ></span>
            {template.name}
          </h6>
          <p className="text-secondary small flex-grow-1">{template.description}</p>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-navy btn-sm flex-grow-1" onClick={onPreview}>
              <i className="bi bi-eye me-1"></i>Preview
            </button>
            <button className="btn btn-navy btn-sm flex-grow-1" onClick={onUse}>
              <i className="bi bi-check2-circle me-1"></i>Use Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
