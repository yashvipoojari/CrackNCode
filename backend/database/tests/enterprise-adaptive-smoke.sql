-- Rollback-only smoke test for the enterprise/adaptive schema.
-- Run only after applying 001_enterprise_adaptive_foundation.sql to a
-- development Supabase project. It uses an existing Auth user as a test actor
-- and removes every test row with ROLLBACK.
--
-- Run this file in the Supabase SQL Editor while signed in as a project admin.

begin;

do $smoke$
declare
  v_user uuid;
  v_email text;
  v_org uuid;
  v_job_result jsonb;
  v_job uuid;
  v_blueprint uuid;
  v_simulation_id uuid;
  v_simulation_type text;
  v_hash text;
  v_invite jsonb;
  v_invitation_id uuid;
  v_session jsonb;
  v_session_id uuid;
  v_submission jsonb;
  v_submission_id uuid;
  v_turn jsonb;
  v_turn_id uuid;
  v_report jsonb;
  v_report_id uuid;
  v_report_status text;
begin
  select id, lower(email)
    into v_user, v_email
  from auth.users
  where email is not null
  order by created_at
  limit 1;

  if v_user is null then
    raise exception 'Create/sign in at least one Supabase Auth user before running this smoke test.';
  end if;

  perform set_config('request.jwt.claim.sub', v_user::text, true);
  perform set_config('request.jwt.claim.email', v_email, true);
  perform set_config(
    'request.jwt.claims',
    jsonb_build_object('sub',v_user,'email',v_email,'role','authenticated')::text,
    true
  );

  if has_column_privilege(
    'authenticated','public.cnc_candidate_invitations','token_hash','SELECT'
  ) then
    raise exception 'Invitation token_hash must not be readable by authenticated users.';
  end if;

  if has_table_privilege('authenticated','public.cnc_work_simulations','INSERT') then
    raise exception 'Candidates must not directly insert or alter work simulation definitions.';
  end if;

  v_org := public.cnc_create_organization(
    'CrackNCode Smoke Test',
    'cnc-smoke-' || substr(gen_random_uuid()::text,1,8)
  );

  -- Technology path: create blueprint, incident simulation, candidate session,
  -- practical submission, spoken answer, evidence review and released report.
  v_job_result := public.cnc_create_job_with_blueprint(
    v_org,
    'Junior Java Engineer',
    'technology',
    'Build Java services, debug production issues, write automated tests, design REST APIs and collaborate with product teams.',
    'entry',
    900,
    '[
      {"code":"java_programming","importance":"critical","minimumLevel":2,"weight":40,
       "assessmentMethods":["voice","code"],
       "evidenceCriteria":["Uses Java constructs correctly"],
       "questionSeeds":{"anchor":["Explain a Java class."],"probes":["Why?"]}},
      {"code":"debugging_testing","importance":"high","minimumLevel":2,"weight":30,
       "assessmentMethods":["voice","simulation"],
       "evidenceCriteria":["Identifies likely root causes"],
       "questionSeeds":{"anchor":["How do you investigate a production bug?"]}},
      {"code":"problem_solving","importance":"high","minimumLevel":2,"weight":30,
       "assessmentMethods":["voice"],
       "evidenceCriteria":["Frames the problem"],
       "questionSeeds":{"anchor":["Describe a problem you solved."]}}
    ]'::jsonb
  );

  v_job := (v_job_result->>'job_id')::uuid;
  v_blueprint := (v_job_result->>'blueprint_id')::uuid;

  perform public.cnc_approve_blueprint(v_blueprint);

  select id,work_type
    into v_simulation_id,v_simulation_type
  from public.cnc_work_simulations
  where job_id=v_job and blueprint_id=v_blueprint and active=true;

  if v_simulation_type <> 'debugging_case' then
    raise exception 'Expected technology debugging_case, received %',v_simulation_type;
  end if;

  v_hash := md5(gen_random_uuid()::text) || md5(gen_random_uuid()::text);
  v_invite := public.cnc_create_candidate_invitation(
    v_org,v_job,v_blueprint,v_email,v_hash,now()+interval '7 days'
  );
  v_invitation_id := (v_invite->>'invitation_id')::uuid;

  perform public.cnc_accept_candidate_invitation(v_hash,'smoke-test-v1');
  v_session := public.cnc_start_candidate_interview(v_invitation_id);
  v_session_id := (v_session->>'session_id')::uuid;

  v_submission := public.cnc_submit_work_simulation(
    v_session_id,
    v_simulation_id,
    jsonb_build_object(
      'response',
      'The first database commit succeeded but the caller timed out. The retry lacked a stable idempotency key. Persist request keys, make retries idempotent, and test concurrency and timeout cases.'
    )
  );
  v_submission_id := (v_submission->>'submission_id')::uuid;

  perform public.cnc_record_work_submission_evidence(
    v_submission_id,
    'demonstrated',
    3,
    0.9,
    'Candidate linked the duplicate order to retry-after-commit and proposed an idempotency strategy with relevant tests.',
    'Persist request keys and make retries idempotent.',
    'smoke-human-review-v1'
  );

  v_turn := public.cnc_create_interview_turn(
    v_session_id,
    'java_programming',
    'anchor',
    'Explain how a Java class supports encapsulation.',
    1,
    '{"type":"ask_anchor","reason":"smoke_test"}'::jsonb
  );
  v_turn_id := (v_turn->>'turn_id')::uuid;

  perform public.cnc_submit_interview_response(
    v_turn_id,
    'A Java class groups state and behaviour and controls access through methods.',
    0.95
  );

  perform public.cnc_record_reviewer_evidence(
    v_turn_id,
    'demonstrated',
    3,
    0.9,
    'Candidate explained class responsibility and encapsulation.',
    'A class groups state and behaviour and controls access through methods.',
    'smoke-human-review-v1'
  );

  perform public.cnc_complete_candidate_interview(v_session_id);

  v_report := public.cnc_generate_assessment_report(v_session_id);
  v_report_id := (v_report->>'report_id')::uuid;
  perform public.cnc_review_assessment_report(v_report_id);
  perform public.cnc_release_assessment_report(v_report_id);

  select status into v_report_status
  from public.cnc_assessment_reports
  where id=v_report_id;

  if v_report_status <> 'released' then
    raise exception 'Expected report status released, received %',v_report_status;
  end if;

  if not exists (
    select 1 from public.cnc_evidence_records
    where session_id=v_session_id and evidence_type='simulation_action'
  ) then
    raise exception 'Work simulation evidence was not attached to the interview.';
  end if;

  raise notice 'Technology interview + work-sample + report flow passed.';

  -- SAP/Finance business role provisions a financial reconciliation case.
  v_job_result := public.cnc_create_job_with_blueprint(
    v_org,
    'SAP FICO Analyst',
    'business',
    'Support SAP S/4HANA Finance, investigate vendor payment proposal discrepancies, analyse reconciliations and document financial controls.',
    'entry',
    900,
    '[
      {"code":"financial_acumen","importance":"critical","minimumLevel":2,"weight":50,
       "assessmentMethods":["voice","simulation"],
       "evidenceCriteria":["Explains reconciliation checks"],
       "questionSeeds":{"anchor":["How would you investigate a payment proposal discrepancy?"]}},
      {"code":"requirements_analysis","importance":"high","minimumLevel":2,"weight":25,
       "assessmentMethods":["voice","simulation"],
       "evidenceCriteria":["Clarifies business requirements"],
       "questionSeeds":{"anchor":["How do you clarify requirements?"]}},
      {"code":"problem_solving","importance":"medium","minimumLevel":2,"weight":25,
       "assessmentMethods":["voice"],
       "evidenceCriteria":["Frames the problem"],
       "questionSeeds":{"anchor":["Describe a problem."]}}
    ]'::jsonb
  );

  v_job := (v_job_result->>'job_id')::uuid;
  v_blueprint := (v_job_result->>'blueprint_id')::uuid;
  perform public.cnc_approve_blueprint(v_blueprint);

  select work_type into v_simulation_type
  from public.cnc_work_simulations
  where job_id=v_job and blueprint_id=v_blueprint and active=true;

  if v_simulation_type <> 'finance_case' then
    raise exception 'Expected finance_case for SAP FICO, received %',v_simulation_type;
  end if;

  -- Business Analyst role without finance competency provisions a general
  -- requirements/data-analysis case.
  v_job_result := public.cnc_create_job_with_blueprint(
    v_org,
    'Business Analyst',
    'business',
    'Elicit stakeholder requirements, analyse onboarding funnel data, document user stories, acceptance criteria and process improvements.',
    'entry',
    900,
    '[
      {"code":"requirements_analysis","importance":"critical","minimumLevel":2,"weight":45,
       "assessmentMethods":["voice","simulation"],
       "evidenceCriteria":["Elicits testable requirements"],
       "questionSeeds":{"anchor":["How would you clarify a vague feature request?"]}},
      {"code":"data_interpretation","importance":"high","minimumLevel":2,"weight":35,
       "assessmentMethods":["voice","simulation"],
       "evidenceCriteria":["Interprets data"],
       "questionSeeds":{"anchor":["How would you investigate a KPI drop?"]}},
      {"code":"problem_solving","importance":"medium","minimumLevel":2,"weight":20,
       "assessmentMethods":["voice"],
       "evidenceCriteria":["Frames the problem"],
       "questionSeeds":{"anchor":["Describe a problem."]}}
    ]'::jsonb
  );

  v_job := (v_job_result->>'job_id')::uuid;
  v_blueprint := (v_job_result->>'blueprint_id')::uuid;
  perform public.cnc_approve_blueprint(v_blueprint);

  select work_type into v_simulation_type
  from public.cnc_work_simulations
  where job_id=v_job and blueprint_id=v_blueprint and active=true;

  if v_simulation_type <> 'business_case' then
    raise exception 'Expected business_case for Business Analyst, received %',v_simulation_type;
  end if;
end
$smoke$;

rollback;
