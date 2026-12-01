import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center text-center py-5">
      <h1 className="display-1 fw-bold text-navy">404</h1>
      <p className="lead text-secondary mb-4">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-navy px-4">
        Back to Home
      </Link>
    </div>
  );
}
