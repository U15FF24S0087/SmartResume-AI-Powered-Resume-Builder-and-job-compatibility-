// Section metadata shared by the builder, preview, templates and manager.
export const SECTION_META = [
  { id: 'personal', label: 'Personal Information', icon: 'bi-person-badge', fixed: true },
  { id: 'summary', label: 'Professional Summary', icon: 'bi-text-left' },
  { id: 'education', label: 'Education', icon: 'bi-mortarboard' },
  { id: 'technicalSkills', label: 'Technical Skills', icon: 'bi-braces' },
  { id: 'projects', label: 'Projects', icon: 'bi-kanban' },
  { id: 'internships', label: 'Internship Experience', icon: 'bi-briefcase' },
  { id: 'workExperience', label: 'Work Experience', icon: 'bi-buildings' },
  { id: 'certifications', label: 'Certifications', icon: 'bi-patch-check' },
  { id: 'achievements', label: 'Achievements', icon: 'bi-trophy' },
];

export const sectionLabel = (id) =>
  SECTION_META.find((s) => s.id === id)?.label || id;

export const sectionIcon = (id) =>
  SECTION_META.find((s) => s.id === id)?.icon || 'bi-folder';

export const DEFAULT_SECTION_ORDER = SECTION_META.map((s) => s.id);

export const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    description:
      'Contemporary design with a navy header band, clear section headings and generous spacing.',
    accent: '#17a2b8',
  },
  {
    id: 'professional',
    name: 'Professional',
    description:
      'Traditional corporate layout with serif typography — ideal for experienced professionals.',
    accent: '#0b1f3a',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description:
      'Simple black-and-white design with clean typography and almost no decoration.',
    accent: '#444444',
  },
  {
    id: 'fresher',
    name: 'Fresher',
    description:
      'Built for students and fresh graduates — education, skills, projects and certifications first.',
    accent: '#0d6efd',
  },
  {
    id: 'technical',
    name: 'Technical Developer',
    description:
      'Developer-focused layout that highlights languages, frameworks, GitHub and projects.',
    accent: '#198754',
  },
];

// A blank resume document matching the backend schema.
export const emptyResume = (user, count = 1) => ({
  title: `My Resume ${count}`,
  status: 'draft',
  selectedTemplate: 'modern',
  personalDetails: {
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    professionalTitle: '',
    linkedin: '',
    github: '',
    portfolio: '',
  },
  professionalSummary: '',
  education: [],
  technicalSkills: [],
  projects: [],
  internships: [],
  workExperience: [],
  certifications: [],
  achievements: [],
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
});

// Is a section's data empty? (personal/summary check differently)
export const isSectionEmpty = (resume, id) => {
  switch (id) {
    case 'personal':
      return !resume.personalDetails?.fullName && !resume.personalDetails?.email;
    case 'summary':
      return !resume.professionalSummary?.trim();
    case 'education':
      return (resume.education || []).length === 0;
    case 'technicalSkills':
      return (resume.technicalSkills || []).length === 0;
    case 'projects':
      return (resume.projects || []).length === 0;
    case 'internships':
      return (resume.internships || []).length === 0;
    case 'workExperience':
      return (resume.workExperience || []).length === 0;
    case 'certifications':
      return (resume.certifications || []).length === 0;
    case 'achievements':
      return (resume.achievements || []).length === 0;
    default:
      return true;
  }
};

// The sections actually rendered by templates, in the user's order,
// skipping hidden ones. Returns [{id, ...}] in render order.
export const visibleSections = (resume) =>
  (resume.sectionOrder || DEFAULT_SECTION_ORDER)
    .filter((id) => !(resume.hiddenSections || []).includes(id))
    .map((id) => ({
      id,
      label: sectionLabel(id),
      empty: isSectionEmpty(resume, id),
    }));

// "Builder_Tester_Resume_Modern.pdf" — clean filename from name + template.
export const buildPdfFilename = (resume) => {
  const name =
    (resume.personalDetails?.fullName || resume.title || 'resume')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'resume';
  const template = resume.selectedTemplate || 'resume';
  return `${name}_${template.charAt(0).toUpperCase() + template.slice(1)}`;
};
