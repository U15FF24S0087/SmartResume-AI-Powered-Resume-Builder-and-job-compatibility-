import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.trim().length < 2)
      errs.name = 'Enter your full name (at least 2 characters)';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.password || form.password.length < 8)
      errs.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    return errs;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await register(form.name.trim(), form.email, form.password);
      toast('Account created successfully. Welcome to SmartResume!');
      navigate('/dashboard', { replace: true });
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
                  <h3 className="fw-bold text-navy mt-2">Create your account</h3>
                  <p className="text-secondary small mb-0">
                    Start building smarter resumes today.
                  </p>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g. Priya Sharma"
                      value={form.name}
                      onChange={onChange}
                      disabled={submitting}
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Email</label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={onChange}
                      disabled={submitting}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Password</label>
                    <input
                      type="password"
                      name="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      placeholder="At least 8 characters"
                      value={form.password}
                      onChange={onChange}
                      disabled={submitting}
                    />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold small">Confirm Password</label>
                    <input
                      type="password"
                      name="confirm"
                      className={`form-control ${errors.confirm ? 'is-invalid' : ''}`}
                      placeholder="Repeat your password"
                      value={form.confirm}
                      onChange={onChange}
                      disabled={submitting}
                    />
                    {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}
                  </div>

                  <button type="submit" className="btn btn-navy w-100 py-2 fw-semibold" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Creating account…
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </form>

                <p className="text-center text-secondary small mt-4 mb-0">
                  Already have an account? <Link to="/login" className="fw-semibold text-decoration-none">Log in</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
