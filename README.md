# 🐛 Issue Tracker — React + Django

### Project Overview
A full-stack issue tracking web application built with a React frontend and a Django REST API backend (provided).
Users can manage projects, track issues within each project, assign members and labels,
and filter issues by title, assignees, or labels.
The frontend was built from scratch using React with a custom client-side router, consuming the provided REST API.

---

### Key Features
- Project management with full CRUD (create, rename, delete)
- Issue tracking per project with create, edit, and delete support
- Member and label management scoped to each project
- Issue filtering by title search, assignees, and labels
- Custom client-side router (no third-party routing library)
- Consumes a provided RESTful API with filtering and search query parameters

---

### Technologies Used

| Technology | Purpose |
|------------|---------|
| React 19 + TypeScript | Frontend UI |
| Django 6 + Django REST Framework | Backend REST API (provided) |
| Custom Router (lib/router) | Client-side routing |
| Bun | Frontend package manager and dev server |
| uv | Python package manager |
| SQLite | Database (default Django) |

---

### Pages

| Type | Page |
|------|-------|
| Home | Project list with create, rename, delete |
| Project | Issue list, member panel, label panel, issue filters |

---

### Project Structure

```
issue-tracker-react/
│
├── api/                          # Django backend
│   ├── manage.py
│   ├── pyproject.toml
│   ├── fixtures/
│   │   └── dummy.json            # Sample data for development
│   ├── tracker/
│   │   ├── settings.py
│   │   └── urls.py               # API route registration
│   └── projects/
│       ├── models.py             # Project, Issue, Member, Label models
│       ├── serializers.py        # DRF serializers
│       ├── views.py              # ViewSets with filtering/search
│       └── migrations/
│
└── web/                          # React frontend
    ├── package.json
    └── src/
        ├── App.tsx               # Root component + route definitions
        ├── index.tsx             # Entry point
        ├── style.css             # Global styles
        │
        ├── api/
        │   └── crud.ts           # Generic CRUD helper (getList, createItem, updateItem, deleteItem)
        │
        ├── types/
        │   └── project.ts        # TypeScript type definitions
        │
        ├── pages/
        │   ├── Home.tsx          # Project list page
        │   └── Project.tsx       # Project detail page with issues
        │
        ├── components/
        │   ├── Nav.tsx           # Navigation bar
        │   ├── ProjectForm.tsx   # Create project form
        │   ├── ProjectPanel.tsx  # Project list with rename/delete
        │   ├── IssueCard.tsx     # Individual issue with edit/delete
        │   ├── IssueForm.tsx     # Create/edit issue form
        │   ├── IssueFilters.tsx  # Search and filter controls
        │   ├── MembersPanel.tsx  # Member CRUD sidebar panel
        │   └── LabelsPanel.tsx   # Label CRUD sidebar panel
        │
        └── lib/
            └── router/           # Custom client-side router
                ├── Router.tsx
                ├── Route.tsx
                ├── Link.tsx
                ├── hooks.ts
                └── context.ts
```

---

### My Contribution
This is origionally a collaborative team project. My contributions include:

- **Frontend–backend integration** — first to wire the frontend to the REST API via `fetch` and `API_BASE_URL`, establishing the initial data flow
- **Home/Project page scaffolding** — built the initial page structure and configured routing in `App.tsx`
- **Project CRUD** — implemented display, create, rename, and delete on the Home page
- **Generic CRUD helper** — extracted fetch logic into reusable functions, making it easy for other components to consume the API without duplicating code
- **Component refactor** — split `Home.tsx` into smaller, focused components, reducing it from ~90 lines to ~30 and making each piece independently maintainable

---

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/projects/` | List all projects / Create project |
| GET/PUT/DELETE | `/projects/:id/` | Retrieve, update, or delete a project |
| GET/POST | `/issues/` | List issues / Create issue |
| GET/PUT/DELETE | `/issues/:id/` | Retrieve, update, or delete an issue |
| GET/POST | `/members/` | List members / Create member |
| GET/POST | `/labels/` | List labels / Create label |

**Query Parameters (Issues):**
```
/issues/?search=login&assignees=1&assignees=2&labels=1&project=1
```

---

### Getting Started

**Requirements:** Python 3.13+, Bun

#### Backend (Django API)

```bash
cd api
uv sync
uv run manage.py migrate
uv run manage.py loaddata fixtures/dummy.json   # optional: load sample data
uv run manage.py runserver
```

API will be available at `http://localhost:8000`

> `.env` is gitignored. Copy `.env.example` to `.env` before running — without it, API calls will fail with `process is not defined`.

#### Frontend (React)

```bash
cd web
cp .env.example .env   # configure API base URL
bun install
bun dev
```

Frontend will be available at `http://localhost:3000`


