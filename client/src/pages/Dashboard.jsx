import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardCard from '../components/DashboardCard';
import RecentResumes from '../components/RecentResumes';
import AnalysisHistory from '../components/AnalysisHistory';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  fetchStats,
  fetchRecentResumes,
  fetchRecentAnalyses,
  createResume,
  getErrorMessage,
} from '../services/api';

const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

export default function Dashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [s, r, a] = await Promise.all([
        fetchStats(),
        fetchRecentResumes(),
        fetchRecentAnalyses(),
      ]);
      setStats(s.data.stats);
      setResumes(r.data.resumes);
      setAnalyses(a.data.analyses);
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Quick Create Resume – the button is disabled while the request is in
  // flight, so double clicks can never create duplicate resumes.
  const handleCreate = async () => {
    if (creating) return;
    setCreating(true);
    try {
      const res = await createResume();
      toast('Resume created. Redirecting to the editor…');
      navigate(`/dashboard/resumes/${res.data.resume.id}`);
    } catch (err) {
      toast(getErrorMessage(err), 'error');
      setCreating(false);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Welcome + profile row */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
        <div>
          <h4 className="fw-bold text-navy mb-1">
            Welcome back, {user?.name} 👋
          </h4>
          <p className="text-secondary mb-0 small">
            <i className="bi bi-envelope me-1"></i>
            {user?.email} &nbsp;·&nbsp;
            <i className="bi bi-calendar3 me-1"></i>
            Member since {fmtDate(user?.createdAt)}
          </p>
        </div>
        <button
          className="btn btn-navy px-4 py-2 fw-semibold"
          onClick={handleCreate}
          disabled={creating || loading}
        >
          <i className="bi bi-plus-lg me-2"></i>
          {creating ? 'Creating…' : 'Create New Resume'}
        </button>
      </div>

      {/* Statistic cards */}
      {loading || !stats ? (
        <div className="row g-3">
          {[0, 1, 2, 3].map((i) => (
            <div className="col-md-6 col-xl-3" key={i}>
              <div className="dashboard-card p-4 rounded-4">
                <div className="placeholder-glow">
                  <span className="placeholder col-6 d-block rounded mb-2"></span>
                  <span className="placeholder col-4 d-block rounded"></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row g-3">
          <div className="col-md-6 col-xl-3">
            <DashboardCard
              label="Total Resumes"
              icon="bi-file-earmark-text"
              color="linear-gradient(135deg,#17a2b8,#0b1f3a)"
            >
              {stats.totalResumes}
            </DashboardCard>
          </div>
          <div className="col-md-6 col-xl-3">
            <DashboardCard
              label="Resume Analyses"
              icon="bi-clipboard2-check"
              color="linear-gradient(135deg,#6f42c1,#0b1f3a)"
            >
              {stats.totalAnalyses}
            </DashboardCard>
          </div>
          <div className="col-md-6 col-xl-3">
            <DashboardCard
              label="Recent Activity"
              icon="bi-activity"
              color="linear-gradient(135deg,#fd7e14,#0b1f3a)"
            >
              <span style={{ fontSize: '1.1rem' }}>{stats.lastActivity.type}</span>
              <div className="text-secondary small fw-normal">{fmtDate(stats.lastActivity.at)}</div>
            </DashboardCard>
          </div>
          <div className="col-md-6 col-xl-3">
            <DashboardCard
              label="Member Since"
              icon="bi-calendar-check"
              color="linear-gradient(135deg,#198754,#0b1f3a)"
            >
              <span style={{ fontSize: '1.1rem' }}>{fmtDate(stats.accountCreatedAt)}</span>
              <div className="text-secondary small fw-normal">
                {stats.accountCreatedAt &&
                  Math.max(
                    0,
                    Math.floor((Date.now() - new Date(stats.accountCreatedAt)) / 86400000)
                  )}{' '}
                days with SmartResume
              </div>
            </DashboardCard>
          </div>
        </div>
      )}

      {/* Recent resumes + analysis history */}
      <div className="row g-4">
        <div className="col-lg-6">
          <RecentResumes
            resumes={resumes}
            loading={loading}
            onCreate={handleCreate}
            creating={creating}
          />
        </div>
        <div className="col-lg-6">
          <AnalysisHistory analyses={analyses} loading={loading} />
        </div>
      </div>

      {loading && (
        <div className="d-flex justify-content-center mt-2">
          <Spinner label="Loading your dashboard…" />
        </div>
      )}
    </div>
  );
}
