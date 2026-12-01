# SmartResume – AI-Powered Resume Builder & Job Compatibility Analyzer

A full MERN-stack application that helps students, freshers, and professionals build
professional resumes, analyze resume quality (ATS-style), match resumes against job
descriptions, and track skill gaps.

## Tech Stack

- **Frontend:** React 18 (Vite), React Router 6, Bootstrap 5, Axios
- **Backend:** Node.js, Express 4, Mongoose 8
- **Database:** MongoDB
- **Auth:** JWT + bcryptjs

## Folder Structure

```
SmartResume/
├── client/                 # React frontend
│   ├── src/
│   │   ├── assets/styles/ # global CSS theme (navy/white)
│   │   ├── components/    # Navbar, Sidebar, DashboardCard, RecentResumes,
│   │   │                  # AnalysisHistory, ProtectedRoute, Spinner, ApiStatus
│   │   ├── context/       # AuthContext, ToastContext
│   │   ├── layouts/       # MainLayout (public), DashboardLayout (private)
│   │   ├── pages/         # Landing, Login, Register, Dashboard, ResumeEditor
│   │   ├── services/      # api.js – central axios instance + API functions
│   │   ├── App.jsx
│   │   └── main.jsx
├── server/                 # Express backend
│   ├── config/            # db.js – MongoDB connection
│   ├── controllers/        # authController, dashboardController, resumeController
│   ├── middleware/         # auth.js (JWT protect/adminOnly), errorHandler.js
│   ├── models/             # User, Resume, ResumeAnalysis
│   ├── routes/             # authRoutes, dashboardRoutes, resumeRoutes, health
│   ├── scripts/            # cleanupTestUsers.js (dev helper)
│   ├── server.js
│   └── .env / .env.example
├── package.json            # root – runs client + server together
└── README.md
```

## Features implemented so far

- ✅ User registration with validation, duplicate-email check, bcrypt hashing
- ✅ Login with JWT, logout, session restore on refresh
- ✅ Protected routes (frontend) + JWT middleware (backend)
- ✅ Per-user data isolation (users can only read their own resumes/analyses)
- ✅ Dashboard with real MongoDB statistics: total resumes, total analyses,
  recent activity, account age
- ✅ Recent resumes list with status/dates and View/Edit actions
- ✅ Analysis history with empty state (populated by the ATS module later)
- ✅ Quick Create Resume → creates a real document and opens the editor page
- ✅ **Resume Builder**: personal info, summary (char counter), education,
  categorized technical skills, projects, internships, work experience,
  certifications, achievements — all add/edit/delete, saved to MongoDB
- ✅ **Section management**: drag-and-drop reordering (@dnd-kit), hide/show
  toggles, order + visibility persisted per resume (hiding never deletes data)
- ✅ **Autosave** (1.5 s debounce) with save-status badge, manual Save,
  network-failure handling, duplicate-submission guards
- ✅ **5 templates**: Modern, Professional, Minimal, Fresher, Technical
  Developer — switchable without data loss, saved per resume
- ✅ **Template gallery** with live-rendered thumbnails (sample data, labelled)
- ✅ **Live A4 preview** updating on every edit, section change, reorder and
  template switch; scales responsively
- ✅ **PDF export** via the browser print engine on the resume sheet only
  (selectable text, native pagination, professional filename)
- ✅ Resume list page: create, edit, preview, duplicate, delete (with confirm)
- ✅ Rate limiting, Helmet, central error handling, async route wrapper

## API Reference

| Method | Endpoint                      | Auth | Purpose                       |
| ------ | ----------------------------- | ---- | ----------------------------- |
| POST   | /api/auth/register            | –    | Create account (201)          |
| POST   | /api/auth/login               | –    | Get JWT (200)                 |
| GET    | /api/auth/me                  | JWT  | Current user                  |
| GET    | /api/dashboard/stats         | JWT  | Real dashboard statistics     |
| GET    | /api/dashboard/recent-resumes | JWT  | 5 most recent resumes         |
| GET    | /api/dashboard/recent-analyses| JWT  | 5 most recent analyses        |
| POST   | /api/dashboard/create-resume  | JWT  | Quick-create a resume (201)    |
| POST   | /api/resumes                  | JWT  | Create resume                  |
| GET    | /api/resumes                  | JWT  | List own resumes               |
| GET    | /api/resumes/:id             | JWT  | Fetch one own resume           |
| PUT    | /api/resumes/:id             | JWT  | Full update (autosave)         |
| DELETE | /api/resumes/:id             | JWT  | Delete resume + analyses       |
| PATCH  | /api/resumes/:id/sections    | JWT  | Section order + visibility     |
| PATCH  | /api/resumes/:id/template    | JWT  | Switch template                |
| POST   | /api/resumes/:id/duplicate    | JWT  | Duplicate a resume (201)       |
| GET    | /api/health                   | –    | Uptime check                   |

Status codes: 201 created, 400 validation, 401 unauthorized, 403 forbidden,
404 not found, 409 duplicate email, 500 server error.

## Setup

```bash
npm run install:all          # root + server + client

# environment files
cp .env.example server/.env    # set MONGO_URI + a strong JWT_SECRET
cp .env.example client/.env    # keep only VITE_API_URL
```

## Running

```bash
npm run dev        # both servers
npm run server     # API on http://localhost:5000
npm run client     # UI on http://localhost:5173
```

The Vite dev server proxies `/api/*` to Express, so the browser talks to the
backend without CORS issues.

## Manual test checklist

1. Register at `/register` → redirected to `/dashboard` with 0/0 stats.
2. Log out, log in at `/login` → session restores after browser refresh.
3. Visit `/dashboard` while logged out → redirected to `/login`.
4. Click **Create New Resume** → new document appears in Recent Resumes and
   the Total Resumes stat increases (double-clicking creates only one).
5. Run `node scripts/cleanupTestUsers.js` in `server/` to remove test accounts.

### Resume builder test flow

1. Log in → **My Resumes** → **New Resume**.
2. Fill personal info; type a summary (watch the character counter).
3. Add education, skills (try categories), projects, an internship, a job.
4. Drag sections in **Sections** to reorder; toggle a section off (data kept).
5. Watch the live preview update on every change; the badge cycles
   *Unsaved changes → Saving… → All changes saved*.
6. Refresh the browser — data and section order survive.
7. Try all 5 templates (right panel) — data is preserved in every one.
8. **Download PDF** → in the print dialog choose *Save as PDF*.
9. Back on **My Resumes**: duplicate and delete (confirmation required).

Backend API regression: `powershell -ExecutionPolicy Bypass -File
server/scripts/testResumeApi.ps1` (needs the server running).

## Roadmap

1. ✅ Project setup, Express server, MongoDB connection
2. ✅ Authentication + user dashboard
3. ✅ Resume builder (full editor, section CRUD, reordering, autosave)
4. ✅ Templates + PDF export
5. ATS analyzer
6. Job description matching
7. Skill gap analyzer
8. AI assistant
9. Admin dashboard
10. Deployment
