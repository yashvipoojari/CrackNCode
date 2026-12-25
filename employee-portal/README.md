# CrackNCode Employee Portal

This is an independent React + Vite candidate application. It is separate from the legacy `frontend/` application and from `company-portal/`.

## Run in VS Code

1. Open the repository in VS Code.
2. Open a terminal in this folder: `employee-portal`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_API_URL=http://localhost:5000`.
5. Start the backend from `../backend`.
6. Run:

```bash
npm install
npm run dev
```

Open **http://localhost:5175**.

## Employee workflow

- Create an employee account or sign in.
- Browse published jobs and filter by Technology or Business.
- Open a job to read the complete description and work details.
- Apply and add an optional note to the hiring team.
- Track the status of your applications.
- Open company interview invitations on this same portal, provide consent, and complete the voice-first interview and practical work sample.

Only published jobs are listed. Browsing does not automatically create an interview session. Personal practice history is not shared with employers.
