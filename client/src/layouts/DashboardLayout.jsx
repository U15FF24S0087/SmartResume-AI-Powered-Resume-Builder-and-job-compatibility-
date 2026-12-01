import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

// Shell for all authenticated pages: fixed sidebar + top header
// with the user's name and the logout button.
export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />

      <div className="dashboard-content flex-grow-1 d-flex flex-column">
        <header className="dashboard-topbar bg-white d-flex align-items-center justify-content-between px-3 px-lg-4 py-3 shadow-sm sticky-top">
          <button
            className="btn btn-navy d-lg-none"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <i className="bi bi-list fs-5"></i>
          </button>

          <h5 className="mb-0 fw-bold text-navy d-none d-lg-block">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h5>

          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-sm-block text-end">
              <div className="fw-semibold text-navy" style={{ fontSize: '.9rem' }}>
                {user?.name}
              </div>
              <div className="text-secondary" style={{ fontSize: '.78rem' }}>
                {user?.email}
              </div>
            </div>
            <div
              className="avatar-circle d-flex align-items-center justify-content-center text-white fw-bold"
              title={user?.name}
            >
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <button className="btn btn-outline-danger btn-sm px-3" onClick={logout}>
              <i className="bi bi-box-arrow-right me-1"></i> Logout
            </button>
          </div>
        </header>

        <main className="p-3 p-lg-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
