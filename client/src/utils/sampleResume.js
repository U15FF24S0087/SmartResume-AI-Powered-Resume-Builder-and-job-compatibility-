// SAMPLE DATA — used ONLY for template thumbnails in the gallery so
// users can see what a finished resume looks like. It is never saved
// and clearly separated from real user data.
export const SAMPLE_RESUME = {
  title: 'Template Preview',
  status: 'complete',
  selectedTemplate: 'modern',
  personalDetails: {
    fullName: 'Ananya Rao',
    professionalTitle: 'Full Stack Developer',
    email: 'ananya.rao@example.com',
    phone: '+91 98765 43210',
    location: 'Hyderabad, India',
    linkedin: 'linkedin.com/in/ananyarao',
    github: 'github.com/ananyarao',
    portfolio: 'ananyarao.dev',
  },
  professionalSummary:
    'Full stack developer with 3 years of experience building scalable MERN applications. Led a team of 4 to ship a payments platform serving 50k users.',
  education: [
    {
      degree: 'B.Tech',
      specialization: 'Computer Science',
      institution: 'NIT Warangal',
      startYear: '2017',
      endYear: '2021',
      grade: '8.9 CGPA',
      description: 'Coursework: DBMS, Operating Systems, Distributed Systems.',
    },
  ],
  technicalSkills: [
    { name: 'JavaScript', category: 'language' },
    { name: 'Python', category: 'language' },
    { name: 'React', category: 'framework' },
    { name: 'Node.js', category: 'framework' },
    { name: 'MongoDB', category: 'database' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'Docker', category: 'tool' },
    { name: 'AWS', category: 'tool' },
  ],
  projects: [
    {
      title: 'PayFlow — Payments Platform',
      techStack: ['React', 'Node.js', 'MongoDB', 'Redis'],
      description: 'Handled 10k+ daily transactions with 99.9% uptime.',
      githubUrl: 'github.com/ananyarao/payflow',
      duration: '2023 – 2024',
    },
    {
      title: 'CampusConnect',
      techStack: ['React Native', 'Express'],
      description: 'College events app with 2k+ installs in launch month.',
      githubUrl: 'github.com/ananyarao/campusconnect',
      duration: '2022',
    },
  ],
  internships: [
    {
      company: 'Zerodha',
      role: 'Backend Intern',
      startDate: 'May 2020',
      endDate: 'Jul 2020',
      responsibilities: 'Built internal caching layer, cutting p95 latency by 30%.',
      techStack: ['Node.js', 'Redis'],
    },
  ],
  workExperience: [
    {
      company: 'Freshworks',
      jobTitle: 'Software Engineer',
      employmentType: 'full-time',
      startDate: 'Jul 2021',
      endDate: '',
      current: true,
      responsibilities:
        'Own the notification service (Node.js, Kafka).\nMentor two junior engineers.',
      achievements: ['Promoted in 18 months', 'Reduced infra cost by 25%'],
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Developer – Associate',
      organization: 'Amazon Web Services',
      issueDate: 'Mar 2024',
      credentialId: 'AWS-DVA-88213',
      credentialUrl: '',
    },
  ],
  achievements: [
    {
      title: 'Smart India Hackathon – National Finalist',
      description: 'Top 5 of 1,200 teams.',
      date: '2020',
    },
  ],
  sectionOrder: [
    'personal',
    'summary',
    'workExperience',
    'projects',
    'technicalSkills',
    'education',
    'internships',
    'certifications',
    'achievements',
  ],
  hiddenSections: [],
};
