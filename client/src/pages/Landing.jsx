import ApiStatus from '../components/ApiStatus.jsx';

const features = [
  {
    icon: 'bi-file-earmark-text',
    title: 'Resume Builder',
    text: 'Build a professional, section-by-section resume with a live preview and PDF download.',
  },
  {
    icon: 'bi-clipboard2-check',
    title: 'ATS Analyzer',
    text: 'Check keywords, skills, section completeness and formatting with a clear compatibility score.',
  },
  {
    icon: 'bi-bullseye',
    title: 'Job Matching',
    text: 'Paste a job description and instantly see matched skills, missing skills and a match percentage.',
  },
  {
    icon: 'bi-graph-up-arrow',
    title: 'Skill Gap Analyzer',
    text: 'Track missing skills with a personal learning checklist you can tick off as you improve.',
  },
  {
    icon: 'bi-stars',
    title: 'AI Assistant',
    text: 'Improve your summary and project bullets, or rewrite them with stronger action verbs.',
  },
  {
    icon: 'bi-file-earmark-pdf',
    title: '5 Templates',
    text: 'Modern, Professional, Minimal, Fresher and Technical Developer templates to choose from.',
  },
];

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="hero-section text-white text-center">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <span className="badge bg-info text-dark mb-3 px-3 py-2 rounded-pill">
                For students, freshers & professionals
              </span>
              <h1 className="display-4 fw-bold mb-3">
                Build a resume that <span className="text-info">gets you hired</span>
              </h1>
              <p className="lead text-white-50 mb-4">
                Create professional resumes, analyze their quality, and compare them
                against any job description to see exactly what skills you are missing.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a href="#features" className="btn btn-info btn-lg fw-semibold px-4">
                  Start Building Free
                </a>
                <a href="#how" className="btn btn-outline-light btn-lg px-4">
                  See How It Works
                </a>
              </div>
              <ApiStatus />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-2">Everything you need to apply smarter</h2>
          <p className="text-center text-secondary mb-5">
            One workspace for building, analyzing and improving your resume.
          </p>
          <div className="row g-4">
            {features.map((f) => (
              <div className="col-md-6 col-lg-4" key={f.title}>
                <div className="feature-card h-100 p-4 rounded-4 bg-white shadow-sm">
                  <div className="feature-icon mb-3">
                    <i className={`bi ${f.icon}`}></i>
                  </div>
                  <h5 className="fw-bold">{f.title}</h5>
                  <p className="text-secondary mb-0">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">How it works</h2>
          <div className="row text-center g-4">
            {[
              ['1', 'Sign up', 'Create your free account in seconds.'],
              ['2', 'Build', 'Fill in your details with guided sections.'],
              ['3', 'Analyze', 'Run the ATS check and job match.'],
              ['4', 'Apply', 'Download your polished resume as a PDF.'],
            ].map(([n, title, text]) => (
              <div className="col-md-3 col-6" key={n}>
                <div className="step-number mx-auto mb-3">{n}</div>
                <h6 className="fw-bold">{title}</h6>
                <p className="text-secondary small mb-0">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
