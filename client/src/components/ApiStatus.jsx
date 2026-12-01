import { useEffect, useState } from 'react';
import { checkHealth } from '../services/api';

// Shows a live indicator that the backend API is reachable.
// This proves the frontend is genuinely talking to the Express server.
export default function ApiStatus() {
  const [status, setStatus] = useState('checking'); // checking | up | down

  useEffect(() => {
    let cancelled = false;
    checkHealth()
      .then(() => !cancelled && setStatus('up'))
      .catch(() => !cancelled && setStatus('down'));
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'checking') {
    return <p className="text-white-50 small mb-0 mt-3">Checking API connection…</p>;
  }

  return status === 'up' ? (
    <p className="small mb-0 mt-3">
      <span className="badge bg-success-subtle text-success border border-success-subtle">
        <i className="bi bi-check-circle-fill me-1"></i> Backend API connected
      </span>
    </p>
  ) : (
    <p className="small mb-0 mt-3">
      <span className="badge bg-danger-subtle text-danger border border-danger-subtle">
        <i className="bi bi-x-circle-fill me-1"></i> Backend API offline – start the server
      </span>
    </p>
  );
}
