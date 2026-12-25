# CrackNCode

**An interview-preparation and coding-practice platform** that brings coding challenges, mock interview practice, resume-based questions, speech transcription, and progress tracking together in one application.

## Overview

CrackNCode is designed to help candidates practise technical problem-solving and prepare for interviews in one place. It combines a React-based interface with a Node.js/Express backend and Supabase-powered authentication and user data.

## Features

- **Coding practice:** Browse programming problems, choose a language, write code in the editor, run it with custom input, and submit it for test-case evaluation.
- **Multiple programming languages:** Python, Java, C++, and JavaScript execution paths are supported by the backend.
- **Interview practice:** Work through a timed practice session, record spoken responses, view the live transcript, and review a session report.
- **Resume-based interview:** Upload a PDF or DOCX resume to generate a six-question interview set: four resume-focused questions and two HR questions.
- **Speech and interview feedback:** The project includes speech metrics and AI-assisted interview evaluation using a locally running Ollama model.
- **Exam mode:** Practise with difficulty-based timers and user-specific attempt progress.
- **Dashboard and analytics:** Review solved-problem activity, practice streaks, weekly goals, interview activity, and performance indicators.
- **Theme support:** Switch the application theme through the interface.

## Tech stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, React Router |
| Code editor | Monaco Editor |
| Backend | Node.js, Express |
| Authentication and user data | Supabase |
| Database libraries / local data | SQLite, Mongoose (MongoDB) |
| Code execution | Python, Java, C++, JavaScript runners |
| AI integration | Ollama (configured with the `llama3.2` model by default) |
| Resume parsing | `pdf-parse`, `mammoth` |

## Repository structure

```text
CrackNCode/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   ├── database/
│   ├── execution/
│   ├── judge/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

## Getting started

### Prerequisites

Install the following before running the project:

- Node.js and npm
- Git
- A Supabase project with the application credentials and database configuration
- Ollama with the configured model installed, for the local AI interview features
- A C++ compiler, Java runtime/compiler, and Python installation for the corresponding code execution features

### 1. Clone the repository

```bash
git clone https://github.com/yashvipoojari/CrackNCode.git
cd CrackNCode
```

### 2. Configure the frontend

Create a `.env` file inside `frontend/`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Install dependencies and start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local development URL in the terminal (normally `http://localhost:5173`).

### 3. Configure the backend

Open a second terminal and create a `.env` file inside `backend/`:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
OLLAMA_URL=http://127.0.0.1:11434/api/generate
OLLAMA_MODEL=llama3.2
MONGO_URI=mongodb://127.0.0.1:27017/interview_coach
```

Install dependencies and start the backend:

```bash
cd backend
npm install
npm run dev
```

The backend uses port `5000` by default. You can check its root endpoint at `http://localhost:5000/`.

### 4.1 Deploy the backend with Java, Python, and C++ toolchains

The coding runner needs the compilers to be installed in the **backend runtime**, not only on your laptop. The repository includes `backend/Dockerfile`, which installs OpenJDK 17 (including `javac`), Python 3, and g++ and runs the API as a non-root user.

For the existing Render backend service:

1. Open the service in the Render Dashboard and go to **Settings**.
2. Under **Build**, choose **Edit** for **Source** and keep the same GitHub repository and `main` branch.
3. Change the runtime to **Docker**.
4. Set the Dockerfile path relative to the service's configured **Root Directory**:
   - If the Root Directory is `backend`, use Dockerfile Path `Dockerfile` and Docker Context `.`.
   - If the Root Directory is blank (repository root), use Dockerfile Path `backend/Dockerfile` and Docker Context `backend`.
5. Keep the existing service environment variables, then deploy.

Keep the existing health-check setting during the runtime switch. After the Docker deployment is Live, open `/api/health/runtime` to verify that the Java compiler/runtime, Python, and C++ compiler are available. The endpoint returns HTTP 503 if a required toolchain is missing. Once it reports `ready`, you can use `/api/health/runtime` as the Render health-check path.

The Java runner uses `JAVA_COMPILER` and `JAVA_EXECUTABLE` when supplied; the Docker image configures these to the OpenJDK 17 binaries. It also defaults the C++ and Python runners to `g++` and `python3`.


> Keep your real environment files private. Never commit Supabase secrets, database credentials, private keys, or other tokens. Use only the public Supabase anon key in frontend configuration; never put a service-role key in frontend code. Set a strong, private `JWT_SECRET` for local/backend use.

### 4. Start Ollama for AI features

If you want to use the local AI-powered interview features, install and start Ollama, then make sure the configured model is available:

```bash
ollama pull llama3.2
ollama serve
```

If Ollama is already running as a background service, you do not need to start it again. The backend's AI routes expect the local Ollama service to be reachable.

## Running the application

Run the frontend and backend in separate terminals:

- Frontend: `cd frontend && npm run dev`
- Backend: `cd backend && npm run dev`

Some features also depend on your Supabase project, its configured tables, and local language runtimes. Configure those services before testing the related functionality.

## Security

- Keep `.env` files out of version control.
- Do not expose Supabase service-role keys or database passwords in frontend code.
- Use strong secrets outside local development.
- Treat uploaded resumes and interview transcripts as personal information; use test data when evaluating the project.

## Enterprise adaptive foundation (v2)

The enterprise redevelopment is being built on the separate branch `redevelopment/enterprise-adaptive-foundation` so the current application remains intact while the new workflows are developed and tested.

### Current foundation slice

- Product requirements and architecture: `docs/product/PRD-v2.md`, `docs/architecture/architecture-v2.md`
- Adaptive interview state machine: `docs/architecture/adaptive-interview-state-machine.md`
- Rule-based job blueprint analyser: `backend/v2/domain/job-blueprint.js`
- Deterministic adaptive controller: `backend/v2/domain/adaptive-interview.js`
- Authenticated enterprise API: `/api/v2`
- Company workspace and job blueprint review: `/enterprise`
- Candidate invitation/consent: `/candidate/invite/:token`
- Voice-first candidate interview with browser speech/captions and timer: `/candidate/interview/:sessionId`
- Job-specific work samples: software incident debugging; business requirements/data analysis; SAP/finance payment reconciliation.
- Recruiter evidence-review queues for spoken answers and work samples.
- Evidence report lifecycle: draft generation → human review → hiring-manager release to the candidate.
- Candidate session and simulation APIs plus deterministic adaptive controller: `/api/v2/interviews/*`
- Non-destructive Supabase schema: `backend/database/migrations/001_enterprise_adaptive_foundation.sql`

### Local setup for the v2 workspace

1. The additive migrations are in `backend/database/migrations/` (001–004). They create the new `cnc_*` tables, application workflow and published-job access rules; they do not delete or rewrite the existing application tables. Apply pending migrations to your intended Supabase project before using these routes.
2. Copy `backend/.env.v2.example` to your local backend environment file and set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `FRONTEND_URL`, and `CANDIDATE_APP_URL`. Use the same project URL/public anon-or-publishable key as the frontend. Never use a service-role key for this v2 user-scoped API.
3. Configure the frontend with `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_API_URL=http://localhost:5000` (see `frontend/.env.v2.example`).
4. Start the backend and frontend in separate terminals.
5. Sign in and open `http://localhost:5173/enterprise`.

The initial job analyser uses deterministic role templates and keywords. It creates a **draft** blueprint and explicitly requires hiring-manager review. It does not claim to perform AI-based competency scoring. The adaptive controller is deterministic and evidence-bound. Candidate voice currently uses browser speech recognition/synthesis with editable captions; a production streaming voice provider and automated, validated AI evaluator remain later integrations. Until an evaluator is configured, candidate responses enter a human evidence-review queue and the next adaptive question waits for reviewer evidence. Work-sample responses also enter a human evidence-review queue and are attached to a competency in the approved blueprint. Reports distinguish not-assessed and insufficient-evidence states, include evidence excerpts, and are only shown to candidates after human review and release.


### Separate company and employee portals

The two user-facing applications are deliberately independent from the old `frontend/` app and from each other:

| Application | Folder | Local URL | Purpose |
|---|---|---|---|
| Company portal | `company-portal/` | `http://localhost:5174` | Create/edit job descriptions, approve assessment blueprints, publish/pause/close jobs, review applications and create interview invitations. |
| Employee portal | `employee-portal/` | `http://localhost:5175` | Browse published jobs, read the complete description, apply, track application status and open interview invitations. |
| Backend | `backend/` | `http://localhost:5000` | Shared authenticated API, tenant permissions and database operations. |

Each portal has its own `.env.example`. In each folder, copy it to `.env` and add the same Supabase URL and public anon/publishable key. Do not use a service-role key in either browser app.

#### Start the backend

From a terminal in the repository root:

```bash
cd backend
npm install
```

Create `backend/.env` using `backend/.env.v2.example`. Set:
- `SUPABASE_URL` and `SUPABASE_ANON_KEY` to the connected Supabase project URL and public key;
- `FRONTEND_URL=http://localhost:5173,http://localhost:5174,http://localhost:5175`;
- `CANDIDATE_APP_URL=http://localhost:5175` so company-generated interview invitations open in the employee portal.

Then run:

```bash
npm run dev
```

#### Start the company portal

Open a second terminal:

```bash
cd company-portal
npm install
```

Copy `.env.example` to `.env`, set the Supabase URL/public key and `VITE_API_URL=http://localhost:5000`, then run:

```bash
npm run dev
```

Open `http://localhost:5174`.

#### Start the employee portal

Open a third terminal:

```bash
cd employee-portal
npm install
```

Copy `.env.example` to `.env`, use the same Supabase URL/public key and `VITE_API_URL=http://localhost:5000`, then run:

```bash
npm run dev
```

Open `http://localhost:5175`.

#### Start services using VS Code tasks

The repository includes `.vscode/tasks.json`. Open the repository root in VS Code, choose **Terminal → Run Task**, and start these three tasks in separate terminals:
- `CrackNCode: Backend API (port 5000)`
- `CrackNCode: Company Portal (port 5174)`
- `CrackNCode: Employee Portal (port 5175)`

Complete the `.env` setup in all three folders before starting the tasks.

#### How the two sides work

1. A company signs in to the company portal and creates a private company workspace.
2. The company creates a role description, reviews the proposed competency blueprint, saves it and approves the blueprint.
3. The company publishes the job. Only open jobs with an approved latest blueprint appear in the employee portal.
4. An employee signs in to the employee portal, opens a role, reads the full description and applies.
5. The company sees the application in its applicants tab and can move it through review/shortlist/invited/rejected statuses.
6. The company can create a secure interview invitation for a shortlisted employee. The invite link opens in the employee portal, where consent and the voice interview take place.
7. Editing a published role creates a new draft blueprint version and temporarily hides the listing until the new version is approved and republished. Existing interview sessions remain pinned to the version they started with.

Browsing a role does not create an interview session or share the employee's private practice history.

### Tests

From the backend directory:

```bash
npm test
```

The GitHub Actions workflow `.github/workflows/enterprise-foundation.yml` runs backend domain tests, backend JavaScript syntax checks and the frontend production build.

For Supabase validation, first apply the migration to a **separate development project**. Then run `backend/database/tests/enterprise-adaptive-smoke.sql` in that project's SQL Editor as a project admin. The script checks token-hash column permissions and exercises the technology interview/work-sample/report flow plus SAP Finance and Business Analyst work-sample provisioning. It ends with `ROLLBACK`, so its test organisation, jobs, candidates, sessions and reports are not retained.

## Project status

CrackNCode is maintained as a full-stack project. The repository contains the frontend and backend source code; running it locally requires the external services and environment configuration described above.

## Author

**Yashvi Poojari**

- GitHub: [@yashvipoojari](https://github.com/yashvipoojari)

---

If you find the project interesting, feel free to explore the code and share feedback.
