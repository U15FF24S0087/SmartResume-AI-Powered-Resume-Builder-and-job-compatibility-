import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // If the user was bounced here by ProtectedRoute, send them back
  // to the page they originally wanted after login.
  const from = location.state?.from || '/dashboard';

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast('Please enter your email and password', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const user = await login(form.email, form.password);
      toast(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(from, { replace: true });
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-section d-flex align-items-center">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-5">
            <div className="card card-custom shadow-lg border-0">
              <div className="card-body p-4 p-lg-5">
                <div className="text-center mb-4">
                  <i className="bi bi-file-earmark-person-fill text-navy" style={{ fontSize: '2.2rem' }}></i>
                  <h3 className="fw-bold text-navy mt-2">Welcome back</h3>
                  <p className="text-secondary small mb-0">Log in to continue building.</p>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={onChange}
                      disabled={submitting}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold small">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Your password"
                      value={form.password}
                      onChange={onChange}
                      disabled={submitting}
                    />
                  </div>

                  <button type="submit" className="btn btn-navy w-100 py-2 fw-semibold" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Logging in…
                      </>
                    ) : (
                      'Log In'
                    )}
                  </button>
                </form>

                <p className="text-center text-secondary small mt-4 mb-0">
                  New to SmartResume? <Link to="/register" className="fw-semibold text-decoration-none">Create an account</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
