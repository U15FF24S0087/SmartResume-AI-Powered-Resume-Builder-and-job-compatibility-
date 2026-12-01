export default function Footer() {
  return (
    <footer className="bg-navy text-white-50 py-4 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <div>
          &copy; {new Date().getFullYear()} SmartResume. Built with the MERN stack.
        </div>
        <div className="d-flex gap-3 fs-5">
          <i className="bi bi-github"></i>
          <i className="bi bi-linkedin"></i>
          <i className="bi bi-envelope"></i>
        </div>
      </div>
    </footer>
  );
}
