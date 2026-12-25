# CrackNCode Intelligence — Architecture (v2)

## 1. Architecture principles

1. Preserve the existing application while the new product is built alongside it.
2. Use a modular monolith for core business operations; add separate workers only where workload or isolation requires them.
3. Make the server authoritative for tenant access, interview state transitions and evidence writes.
4. Keep the LLM outside the deterministic policy/state controller.
5. Treat every AI output as untrusted structured input that must pass schema and policy validation.
6. Use an append-only event history for interview turns and assessment decisions.
7. Keep candidate practice data separate from employer-sponsored records.
8. Never execute candidate code inside the API process/container.

## 2. Logical components

### Web applications
- Enterprise console: organisations, members, requisitions, blueprint review, campaigns, reports and audit.
- Candidate workspace: invitations, voice interview, captions, work simulations and private practice.

### Application API
- Authentication adapter: verifies Supabase access tokens.
- Tenant/permission service: resolves organisation membership and role.
- Job intelligence: parses descriptions and proposes competency blueprints.
- Blueprint service: validates, versions and approves assessment plans.
- Interview session manager: persists session state and turns.
- Adaptive controller: deterministic policy for selecting permitted next actions.
- Evaluation gateway: calls a configured evaluator and validates its output.
- Report service: builds evidence-linked reports.
- Audit service: records sensitive actions.

### Realtime/AI infrastructure
- Voice gateway: streaming STT/TTS, turn detection, interruption and reconnect.
- AI provider adapter: provider-independent LLM interface.
- Background workers: resume parsing, report generation, exports and long-running simulation tasks.
- Isolated execution service: container/VM sandbox with resource/time/network limits.

## 3. Data platform

PostgreSQL is the system of record. Supabase Auth remains an identity provider for the first migration stage. Use tenant-owned relational tables, organisation membership checks and row-level security. Private object storage holds resumes and optional recordings; database rows store metadata and access policy, not public file URLs.

Primary entities:
- organisations, organisation_members;
- job_requisitions, job_blueprints;
- competency_definitions, blueprint_competencies;
- assessment_campaigns, invitations;
- interview_sessions, interview_turns, evidence_records;
- simulations, task_submissions;
- evaluation_reports, reviewer_feedback;
- candidate_consents, audit_events.

Use UUID primary keys, UTC timestamps, explicit tenant_id/organisation_id, foreign keys, check constraints and indexes for common tenant/session queries.

## 4. Request trust boundaries

Browser -> API:
- Access token is validated against Supabase Auth.
- Never trust client-provided user_id, organisation role, score, evidence status or next action.
- All writes are checked against membership and resource ownership.

API -> Postgres:
- Prefer user-scoped access token and RLS.
- Privileged server credentials, if ever needed, stay server-side and are used only by narrow audited service methods.
- Database RPCs that create related records must use transactions and enforce role checks.

AI provider:
- Receives minimum necessary content.
- Returns schema-constrained proposed evaluations/actions.
- Output is validated against blueprint competency IDs, rubric levels, session status and time constraints.
- AI cannot directly write scores or advance session state.

Code execution:
- Separate service and trust boundary.
- Ephemeral workspace per submission.
- CPU, memory, wall-clock, output-size, process-count and file-size limits.
- No network access by default.
- Non-root runtime and seccomp/container isolation.
- Never mount API secrets or persistent application storage.

## 5. Adaptive interview state

Session status:
- scheduled
- in_progress
- paused
- completed
- cancelled
- expired

Per-competency evidence status:
- not_assessed
- insufficient
- partial
- demonstrated
- not_demonstrated

A turn stores:
- turn number and type;
- competency reference;
- prompt and prompt version;
- candidate response and transcript confidence;
- evaluation output, evaluator/model version;
- next-action decision and reason;
- created/responded timestamps.

Controller inputs are blueprint, prior turns, evidence and remaining time. Controller output is a typed action: ask_anchor, ask_probe, ask_application, ask_challenge, move_competency, clarify_transcript or complete. The server validates every output.

## 6. Job blueprint pipeline

1. Validate and normalise job description.
2. Detect role family and seniority.
3. Map extracted requirements to a controlled competency catalogue.
4. Propose importance, expected level, assessment method and evidence criteria.
5. Return source/trace information for each recommendation.
6. Require hiring-manager approval.
7. Store an immutable version; edits after approval create a new draft version.

Rule-based templates are the initial provider-independent baseline. A model may later enrich the proposal, but cannot publish or approve the blueprint.

## 7. Suggested monorepo evolution

Keep current folders working. Introduce:
- backend/v2/domain
- backend/v2/services
- backend/v2/repositories
- backend/v2/middleware
- backend/v2/routes
- backend/database/migrations
- backend/v2/tests
- frontend/src/v2/enterprise
- frontend/src/v2/candidate
- docs/product
- docs/architecture

Do not merge the new UI into the old route tree until its build and smoke tests pass.

## 8. Migration strategy

- Existing Supabase Auth users remain the identity source.
- Existing practice sessions and coding data are not deleted or rewritten.
- New enterprise records use separate cnc_* tables and new APIs.
- Backfill/linking is a later, reviewed migration, not an automatic user-data conversion.
- Roll out to an internal test organisation first, then one technology and one business pilot.
