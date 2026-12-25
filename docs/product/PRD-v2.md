# CrackNCode Intelligence — Product Requirements (v2)

**Status:** Foundation specification  
**Product direction:** Enterprise-first, voice-first, technology + business roles, company + candidate workspaces.

## 1. Product statement

CrackNCode is an adaptive, job-specific talent assessment platform. It helps an employer define what a role requires, assess candidates through a voice-led interview and realistic work samples, and review traceable evidence against a company-approved competency blueprint.

It is not an automated hiring decision-maker. AI may plan questions and organise evidence; trained company reviewers remain responsible for consequential hiring decisions.

## 2. Users and tenancy

### Enterprise personas
- Organisation owner/admin: manages tenant, members, security and settings.
- Recruiter: creates requisitions, campaigns and candidate invitations.
- Hiring manager: defines role requirements and approves assessment blueprints.
- Interview reviewer: reviews evidence and assessment reports.
- Auditor: read-only access to permitted audit records.

### Candidate personas
- Invited candidate: participates in an employer's assessment.
- Independent candidate: uses opt-in practice features.
- Returning candidate: reviews their own practice and shared skill evidence.

Company workspaces must be isolated from each other. An organisation must never access another organisation's candidate assessments. Candidate practice data is private by default and separate from employer-sponsored assessments.

## 3. Initial product scope

The first usable enterprise pilot supports:
1. User authentication through the existing Supabase Auth project.
2. Company workspace and membership roles.
3. Technology and business job requisitions.
4. Job-description analysis into an editable competency blueprint.
5. Human approval and versioning of blueprints.
6. Voice-first interview sessions, with transcript/caption fallback.
7. Server-owned adaptive interview state and competency evidence.
8. One technology work sample and one business work sample.
9. Evidence-linked reports and reviewer notes.
10. Consent, audit history, data retention and deletion workflows.

## 4. Job Assessment Blueprint

A blueprint is a versioned, company-approved assessment contract for one requisition. It includes:
- job family, role title, seniority and job context;
- competencies and their role-specific importance;
- minimum proficiency expectation;
- permitted assessment methods;
- evidence criteria and anchored rubric;
- interview time budget and assessment constraints;
- AI assistance policy for practical tasks;
- approved anchor questions and scenario seeds.

The job analyser may propose competencies using role templates and extracted job-description terms. Every proposal must be reviewed by an authorised human before use. Analysis output must identify whether it is rule-based or model-assisted; it must never present an unverified inference as a fact.

## 5. Adaptive interview requirements

The interview is a stateful sequence, not a static question list.

For every turn:
1. Select an approved competency that needs evidence.
2. Select an anchor, probe, application or challenge prompt appropriate to evidence already collected.
3. Deliver the prompt through the voice gateway and show live captions.
4. Capture candidate response and transcript confidence.
5. Evaluate the response against the approved rubric.
6. Store the response, evidence, evaluator version and rationale.
7. Have a deterministic controller validate the next action against the blueprint, time budget and coverage rules.

The controller may choose:
- probe deeper when evidence is incomplete;
- increase complexity within the approved difficulty range;
- introduce a role-specific scenario;
- move to a different competency when sufficient evidence exists;
- end when required coverage or time limits are reached.

If a speech transcript is low-confidence, the system must ask for clarification or allow candidate correction. It must not score a recognition error as a candidate weakness.

Different candidates may receive different follow-ups, but comparisons must rely on common competency definitions, anchored rubrics, calibrated difficulty bands and coverage reporting. A competency that was not assessed must be reported as "not assessed", never as zero.

## 6. Voice experience

Voice is the default interaction mode. Required capabilities:
- streaming speech-to-text and text-to-speech;
- turn detection, pause, repeat and interruption handling;
- live captions and candidate transcript correction;
- reconnection and session recovery;
- clear microphone/network state;
- text fallback and accessible controls;
- configurable language support.

Accent, vocal pitch, facial appearance, eye contact and inferred emotion are not hiring signals. Evaluate job-relevant response content only.

## 7. Workplace simulation

Initial role packs:
- Software Engineer: codebase comprehension, debugging, implementation, tests and requirement change.
- Business Analyst: requirements discovery, data interpretation, process analysis, stakeholder communication and changing scope.

Simulation events must be authored or approved by the company. A simulation may introduce a change request, new evidence, time constraint or stakeholder update. The platform records task artefacts and decisions rather than attempting to infer personality.

## 8. AI collaboration assessment

Assessment policy is configured per task:
- AI prohibited;
- AI permitted;
- AI required.

Where allowed, assess context framing, output verification, error detection, privacy/security awareness and the candidate's understanding of the final work. Record tool access and relevant artefacts transparently. Do not penalise candidates for not using an unapproved external tool.

## 9. Evaluation and reports

Use an anchored four-level rubric (1–4) plus distinct non-score states:
- demonstrated;
- partially demonstrated;
- not demonstrated;
- insufficient evidence;
- not assessed.

Every material finding must link to transcript excerpts, code/task artefacts, test results or reviewer observations. Reports show coverage, evidence quality, uncertainty and reviewer overrides. AI does not make the final hire/reject decision.

## 10. Enterprise requirements

- Multi-tenant data isolation and server-side role checks.
- Organisation membership and invitation lifecycle.
- Requisition, campaign and candidate pipeline management.
- Blueprint approval/versioning.
- Reviewer collaboration and audit trail.
- Configurable retention and export/deletion requests.
- SSO/SCIM and ATS integrations as later enterprise milestones.
- Usage reporting and tenant-level configuration.

## 11. Non-functional requirements

- Session state survives browser refresh and transient connection loss.
- Every assessment action is auditable and timestamped.
- Candidate data is encrypted in transit and at rest.
- Files are stored privately with short-lived access URLs.
- Code execution is isolated, resource-limited and network-restricted.
- No model provider receives data beyond the configured purpose and retention contract.
- The platform supports accessible voice and text alternatives.
- System behaviour is observable: latency, transcription confidence, model version, errors and session recovery are measured.

## 12. MVP acceptance criteria

1. Two organisations can use the same deployment without reading or modifying each other's records.
2. An authorised recruiter can create a requisition and generate a draft blueprint from a job description.
3. A hiring manager can review and approve a blueprint version.
4. The interview controller chooses the next allowed prompt based on current evidence and cannot invent new competencies.
5. Every turn stores the question, answer, competency, evaluator status and next-action reason.
6. Low-confidence transcription is marked for clarification and not scored as poor performance.
7. The report distinguishes scoreable evidence from insufficient/not-assessed competencies.
8. Candidate practice records remain private unless the candidate explicitly shares them.
9. A reviewer can inspect evidence and record an override with reason.
10. The platform can export and delete data according to a tenant's approved retention policy.

## 13. Explicitly out of scope for MVP

- Automated hiring decisions or candidate rejection.
- Facial/emotion/voice-personality inference.
- Unsupervised personality scoring.
- Predictive employee performance claims.
- Broad ATS marketplace.
- Post-hire predictive ranking.
- Collaborative group interviews.
- Hundreds of role templates before the two pilot role journeys are validated.
