import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard', end: true },
  { to: '/dashboard/resumes', icon: 'bi-file-earmark-text', label: 'My Resumes' },
  { to: '/dashboard/templates', icon: 'bi-palette', label: 'Templates' },
  { to: '/dashboard/analyzer', icon: 'bi-clipboard2-check', label: 'ATS Analyzer', soon: true },
  { to: '/dashboard/job-match', icon: 'bi-bullseye', label: 'Job Match', soon: true },
  { to: '/dashboard/skills', icon: 'bi-graph-up-arrow', label: 'Skill Gap', soon: true },
  { to: '/dashboard/profile', icon: 'bi-person-gear', label: 'Profile', soon: true },
];

export default function Sidebar({ open, close }) {
  const { user } = useAuth();

  return (
    <>
      {/* mobile backdrop */}
      {open && <div className="sidebar-backdrop d-lg-none" onClick={close} />}

      <aside
        className={`dashboard-sidebar bg-navy d-flex flex-column ${
          open ? 'mobile-open' : ''
        }`}
      >
        <div className="d-flex align-items-center gap-2 px-4 py-4 text-white">
          <i className="bi bi-file-earmark-person-fill text-info fs-4"></i>
          <span className="fw-bold fs-5">
            Smart<span className="text-info">Resume</span>
          </span>
        </div>

        <nav className="nav flex-column gap-1 px-3 flex-grow-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={close}
              className={({ isActive }) =>
                `sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 ${
                  isActive ? 'active' : ''
                }`
              }
            >
              <i className={`bi ${l.icon}`}></i>
              <span className="flex-grow-1">{l.label}</span>
              {l.soon && (
                <span className="badge bg-info-subtle text-info" style={{ fontSize: '.65rem' }}>
                  soon
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 pb-3">
          <div className="d-flex align-items-center gap-2 px-3 py-2 text-white-50 small">
            <i className="bi bi-person-circle fs-5"></i>
            <span className="text-truncate">{user?.email}</span>
          </div>
        </div>
      </aside>
    </>
  );
}
