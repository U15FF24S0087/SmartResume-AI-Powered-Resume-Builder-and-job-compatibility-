import { useState } from 'react';
import { buildPdfFilename } from '../../utils/sections';

// PDF export uses the browser's native print engine on the #print-root
// subtree (see resume-templates.css). The user picks "Save as PDF" in
// the dialog. We temporarily set document.title to a professional
// filename — Chrome/Firefox use it as the suggested PDF filename.
export default function DownloadPDF({ resume, disabled }) {
  const [preparing, setPreparing] = useState(false);

  const handleDownload = () => {
    if (preparing || disabled) return;
    setPreparing(true);

    const originalTitle = document.title;
    document.title = buildPdfFilename(resume);

    // Give the title a moment to apply before the dialog opens.
    setTimeout(() => {
      window.print();
      document.title = originalTitle;
      setPreparing(false);
    }, 150);
  };

  return (
    <button
      className="btn btn-navy w-100 py-2 fw-semibold no-print"
      onClick={handleDownload}
      disabled={preparing || disabled}
      title="Opens your browser's print dialog – choose 'Save as PDF'"
    >
      <i className="bi bi-download me-2"></i>
      {preparing ? 'Preparing PDF…' : 'Download PDF'}
    </button>
  );
}
