# CrackNCode Company Portal

This is an independent React + Vite employer application. It is separate from the legacy `frontend/` application and from `employee-portal/`.

## Run in VS Code

1. Open the repository in VS Code.
2. Open a terminal in this folder: `company-portal`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_API_URL=http://localhost:5000`.
5. Start the backend from `../backend`.
6. Run:

```bash
npm install
npm run dev
```

Open **http://localhost:5174**.

## Company workflow

- Create a private company workspace.
- Create a job title and full job description.
- Analyse the role, review/edit the suggested competencies and save a draft.
- Approve the assessment blueprint.
- Publish the role to make it visible in the employee portal.
- Edit an existing role to create a new assessment version. The role is temporarily hidden until the new version is approved and republished.
- View applications and update candidate statuses.
- Create secure interview invitation links for shortlisted candidates.

The API enforces organisation membership and company roles. Do not use a Supabase service-role key in this frontend.
