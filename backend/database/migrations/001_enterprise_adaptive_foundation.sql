-- CrackNCode enterprise/adaptive foundation.
-- Non-destructive migration: all new objects use the cnc_ prefix.
-- Apply to Supabase only after reviewing the migration for the target project.

create extension if not exists pgcrypto;

-- Internal RLS helpers live outside PostgREST's exposed public schema.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists public.cnc_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$'),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cnc_organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.cnc_organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','recruiter','hiring_manager','reviewer','auditor')),
  invited_by uuid references auth.users(id) on delete set null,
  joined_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create index if not exists cnc_org_members_user_idx
  on public.cnc_organization_members(user_id, organization_id);

create table if not exists public.cnc_competency_definitions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  job_family text not null check (job_family in ('technology','business','cross_functional')),
  description text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cnc_job_requisitions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.cnc_organizations(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 2 and 160),
  job_family text not null check (job_family in ('technology','business')),
  description text not null check (char_length(trim(description)) >= 40),
  seniority text not null default 'entry' check (seniority in ('intern','entry','junior','mid','senior','lead','executive')),
  employment_type text not null default 'full_time',
  location text,
  status text not null default 'draft' check (status in ('draft','open','on_hold','closed','archived')),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cnc_jobs_org_status_idx
  on public.cnc_job_requisitions(organization_id, status, created_at desc);

create table if not exists public.cnc_job_blueprints (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.cnc_job_requisitions(id) on delete cascade,
  version integer not null check (version > 0),
  status text not null default 'draft' check (status in ('draft','approved','retired')),
  source text not null default 'rule_based' check (source in ('rule_based','model_assisted','human_authored')),
  role_context jsonb not null default '{}'::jsonb,
  time_budget_seconds integer not null default 2700 check (time_budget_seconds between 300 and 10800),
  max_turns integer not null default 24 check (max_turns between 4 and 80),
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (job_id, version),
  check ((status = 'approved' and approved_by is not null and approved_at is not null)
      or status <> 'approved')
);

create index if not exists cnc_blueprints_job_idx
  on public.cnc_job_blueprints(job_id, version desc);

create table if not exists public.cnc_blueprint_competencies (
  id uuid primary key default gen_random_uuid(),
  blueprint_id uuid not null references public.cnc_job_blueprints(id) on delete cascade,
  competency_id uuid not null references public.cnc_competency_definitions(id) on delete restrict,
  importance text not null check (importance in ('critical','high','medium','low')),
  minimum_level integer not null default 3 check (minimum_level between 1 and 4),
  weight numeric(5,2) not null default 1 check (weight > 0 and weight <= 100),
  assessment_methods text[] not null default array['voice']::text[],
  evidence_criteria jsonb not null default '[]'::jsonb,
  question_seeds jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (blueprint_id, competency_id)
);

create index if not exists cnc_blueprint_competencies_order_idx
  on public.cnc_blueprint_competencies(blueprint_id, sort_order);


-- One approved, role-specific work simulation is provisioned per job blueprint.
create table if not exists public.cnc_work_simulations (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.cnc_job_requisitions(id) on delete cascade,
  blueprint_id uuid not null references public.cnc_job_blueprints(id) on delete cascade,
  competency_id uuid not null references public.cnc_competency_definitions(id) on delete restrict,
  task_key text not null,
  title text not null,
  work_type text not null check (work_type in ('debugging_case','business_case','finance_case')),
  instructions text not null,
  scenario jsonb not null default '{}'::jsonb,
  expected_deliverables text[] not null default array[]::text[],
  ai_policy text not null default 'permitted' check (ai_policy in ('prohibited','permitted','required')),
  duration_seconds integer not null default 1200 check (duration_seconds between 300 and 5400),
  active boolean not null default true,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (blueprint_id,task_key)
);

create index if not exists cnc_work_simulations_blueprint_idx
  on public.cnc_work_simulations(blueprint_id,active);

create table if not exists public.cnc_interview_sessions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.cnc_organizations(id) on delete cascade,
  job_id uuid not null references public.cnc_job_requisitions(id) on delete cascade,
  blueprint_id uuid not null references public.cnc_job_blueprints(id) on delete restrict,
  candidate_user_id uuid not null references auth.users(id) on delete restrict,
  status text not null default 'scheduled'
    check (status in ('scheduled','in_progress','paused','completed','cancelled','expired')),
  current_stage text not null default 'discovery',
  time_budget_seconds integer not null check (time_budget_seconds between 300 and 10800),
  state jsonb not null default '{}'::jsonb,
  started_at timestamptz,
  completed_at timestamptz,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cnc_work_submissions (
  id uuid primary key default gen_random_uuid(),
  simulation_id uuid not null references public.cnc_work_simulations(id) on delete restrict,
  session_id uuid not null references public.cnc_interview_sessions(id) on delete cascade,
  candidate_user_id uuid not null references auth.users(id) on delete restrict,
  response jsonb not null,
  status text not null default 'pending_review' check (status in ('pending_review','reviewed')),
  submitted_at timestamptz not null default now(),
  reviewer_user_id uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (simulation_id,session_id)
);

create index if not exists cnc_work_submissions_session_idx
  on public.cnc_work_submissions(session_id,status,submitted_at desc);

create index if not exists cnc_interview_sessions_org_idx
  on public.cnc_interview_sessions(organization_id, status, created_at desc);
create index if not exists cnc_interview_sessions_candidate_idx
  on public.cnc_interview_sessions(candidate_user_id, created_at desc);

create table if not exists public.cnc_interview_turns (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.cnc_interview_sessions(id) on delete cascade,
  turn_number integer not null check (turn_number > 0),
  competency_id uuid references public.cnc_competency_definitions(id) on delete set null,
  competency_code text,
  question_type text not null check (question_type in ('anchor','probe','application','challenge','clarification','system')),
  prompt text not null,
  response_text text,
  transcript_confidence numeric(4,3) check (transcript_confidence between 0 and 1),
  difficulty_level integer check (difficulty_level between 1 and 4),
  evaluation_status text not null default 'pending'
    check (evaluation_status in ('pending','evaluated','pending_review','not_evaluable')),
  evaluation jsonb not null default '{}'::jsonb,
  next_action jsonb not null default '{}'::jsonb,
  evaluator_version text,
  asked_at timestamptz not null default now(),
  answered_at timestamptz,
  unique (session_id, turn_number)
);

create index if not exists cnc_interview_turns_session_idx
  on public.cnc_interview_turns(session_id, turn_number);

create table if not exists public.cnc_evidence_records (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.cnc_interview_sessions(id) on delete cascade,
  turn_id uuid references public.cnc_interview_turns(id) on delete set null,
  blueprint_competency_id uuid not null references public.cnc_blueprint_competencies(id) on delete restrict,
  evidence_type text not null check (evidence_type in ('voice_answer','code_artifact','simulation_action','reviewer_note','other')),
  status text not null check (status in ('insufficient','partial','demonstrated','not_demonstrated')),
  proficiency_level integer check (proficiency_level between 1 and 4),
  confidence numeric(4,3) check (confidence between 0 and 1),
  summary text not null,
  supporting_excerpt text,
  rationale jsonb not null default '{}'::jsonb,
  evaluator_version text,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists cnc_evidence_session_competency_idx
  on public.cnc_evidence_records(session_id, blueprint_competency_id, created_at);

create table if not exists public.cnc_candidate_consents (
  id uuid primary key default gen_random_uuid(),
  candidate_user_id uuid not null references auth.users(id) on delete cascade,
  organization_id uuid not null references public.cnc_organizations(id) on delete cascade,
  session_id uuid references public.cnc_interview_sessions(id) on delete cascade,
  consent_type text not null check (consent_type in ('assessment_processing','audio_recording','data_sharing','practice_sharing')),
  policy_version text not null,
  granted boolean not null,
  captured_at timestamptz not null default now(),
  revoked_at timestamptz
);

create index if not exists cnc_candidate_consents_user_idx
  on public.cnc_candidate_consents(candidate_user_id, organization_id, captured_at desc);

create table if not exists public.cnc_assessment_reports (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null unique references public.cnc_interview_sessions(id) on delete cascade,
  report jsonb not null,
  status text not null default 'draft' check (status in ('draft','reviewed','released')),
  generated_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  released_at timestamptz
);

create table if not exists public.cnc_audit_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.cnc_organizations(id) on delete set null,
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  resource_type text not null,
  resource_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists cnc_audit_org_created_idx
  on public.cnc_audit_events(organization_id, created_at desc);

-- Helper functions are SECURITY DEFINER to avoid recursive membership policies.
create or replace function private.cnc_is_org_member(p_organization_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cnc_organization_members m
    where m.organization_id = p_organization_id
      and m.user_id = auth.uid()
  );
$$;

create or replace function private.cnc_has_org_role(p_organization_id uuid, p_roles text[])
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cnc_organization_members m
    where m.organization_id = p_organization_id
      and m.user_id = auth.uid()
      and m.role = any(p_roles)
  );
$$;

create or replace function private.cnc_can_access_session(p_session_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cnc_interview_sessions s
    where s.id = p_session_id
      and (s.candidate_user_id = auth.uid() or private.cnc_is_org_member(s.organization_id))
  );
$$;

create or replace function private.cnc_can_manage_blueprint(p_blueprint_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.cnc_job_blueprints b
    join public.cnc_job_requisitions j on j.id = b.job_id
    where b.id = p_blueprint_id
      and b.status = 'draft'
      and private.cnc_has_org_role(j.organization_id, array['owner','admin','recruiter','hiring_manager'])
  );
$$;

-- Atomically create an organisation and make the caller its owner.
create or replace function public.cnc_create_organization(p_name text, p_slug text)
returns uuid
language plpgsql security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;
  if char_length(trim(coalesce(p_name, ''))) not between 2 and 120 then
    raise exception 'Organisation name must be 2–120 characters';
  end if;
  if p_slug !~ '^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$' then
    raise exception 'Invalid organisation slug';
  end if;

  insert into public.cnc_organizations(name, slug, created_by)
  values (trim(p_name), p_slug, auth.uid())
  returning id into v_id;

  insert into public.cnc_organization_members(organization_id, user_id, role)
  values (v_id, auth.uid(), 'owner');

  return v_id;
end;
$$;

-- Create a requisition, draft blueprint and competency rows in one transaction.
create or replace function public.cnc_create_job_with_blueprint(
  p_organization_id uuid,
  p_title text,
  p_job_family text,
  p_description text,
  p_seniority text,
  p_time_budget_seconds integer,
  p_competencies jsonb
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_job_id uuid;
  v_blueprint_id uuid;
  v_competency jsonb;
  v_competency_id uuid;
  v_competency_family text;
  v_sim_competency_id uuid;
  v_sim_competency_code text;
  v_sim_task_key text;
  v_sim_title text;
  v_sim_type text;
  v_sim_instructions text;
  v_sim_scenario jsonb;
  v_sim_deliverables text[];
  v_index integer := 0;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;
  if not private.cnc_has_org_role(
    p_organization_id,
    array['owner','admin','recruiter','hiring_manager']
  ) then
    raise exception 'Insufficient organisation permissions';
  end if;
  if jsonb_typeof(p_competencies) <> 'array'
     or jsonb_array_length(p_competencies) < 1
     or jsonb_array_length(p_competencies) > 25 then
    raise exception 'Blueprint must contain 1–25 competencies';
  end if;

  insert into public.cnc_job_requisitions(
    organization_id, title, job_family, description, seniority, created_by
  ) values (
    p_organization_id, trim(p_title), p_job_family, p_description, p_seniority, auth.uid()
  ) returning id into v_job_id;

  insert into public.cnc_job_blueprints(
    job_id, version, status, source, role_context, time_budget_seconds, created_by
  ) values (
    v_job_id, 1, 'draft', 'rule_based',
    jsonb_build_object('approval_required', true),
    p_time_budget_seconds, auth.uid()
  ) returning id into v_blueprint_id;

  for v_competency in select value from jsonb_array_elements(p_competencies)
  loop
    select id, job_family into v_competency_id, v_competency_family
    from public.cnc_competency_definitions
    where code = v_competency->>'code' and active = true;

    if v_competency_id is null then
      raise exception 'Unknown or inactive competency code: %', v_competency->>'code';
    end if;
    if v_competency_family not in (p_job_family, 'cross_functional') then
      raise exception 'Competency % is not compatible with job family %',
        v_competency->>'code', p_job_family;
    end if;

    insert into public.cnc_blueprint_competencies(
      blueprint_id, competency_id, importance, minimum_level, weight,
      assessment_methods, evidence_criteria, question_seeds, sort_order
    ) values (
      v_blueprint_id,
      v_competency_id,
      coalesce(v_competency->>'importance','medium'),
      coalesce((v_competency->>'minimumLevel')::integer,3),
      coalesce((v_competency->>'weight')::numeric,1),
      array(select jsonb_array_elements_text(coalesce(v_competency->'assessmentMethods','["voice"]'::jsonb))),
      coalesce(v_competency->'evidenceCriteria','[]'::jsonb),
      coalesce(v_competency->'questionSeeds','{}'::jsonb),
      v_index
    );
    v_index := v_index + 1;
  end loop;

  if p_job_family = 'technology' then
    select d.id,d.code into v_sim_competency_id,v_sim_competency_code
    from public.cnc_blueprint_competencies bc
    join public.cnc_competency_definitions d on d.id=bc.competency_id
    where bc.blueprint_id=v_blueprint_id
    order by case d.code
      when 'debugging_testing' then 1
      when 'api_engineering' then 2
      when 'problem_solving' then 3
      else 4
    end,bc.sort_order
    limit 1;

    v_sim_task_key := 'technology-incident-v1';
    v_sim_title := 'Production incident: duplicate order creation';
    v_sim_type := 'debugging_case';
    v_sim_instructions := 'Investigate the incident evidence. Explain the most likely root cause, propose a safe technical fix, define tests that would catch the failure, and describe rollout and monitoring. State assumptions and any missing information you would request.';
    v_sim_deliverables := array[
      'Root-cause hypothesis linked to the supplied evidence',
      'Proposed code, API or data-layer change and its trade-offs',
      'Test plan covering retry, timeout and concurrency edge cases',
      'Safe rollout, monitoring and recovery plan'
    ];
    v_sim_scenario := jsonb_build_object(
      'context','A production order API occasionally creates two orders for one customer action. The client reports a timeout and retries the request.',
      'observations',jsonb_build_array(
        '10:14:02 POST /orders received; request_id=req-81; no idempotency key present',
        '10:14:02 database INSERT committed; order_id=ord-410',
        '10:14:07 gateway timed out before the client received the response',
        '10:14:08 client retried POST /orders with a new request_id=req-82',
        '10:14:08 database INSERT committed again; order_id=ord-411',
        '10:14:09 both orders were confirmed and sent to fulfilment'
      ),
      'constraints',jsonb_build_array(
        'Existing mobile clients cannot all be upgraded immediately',
        'Order creation must remain available during the fix',
        'The platform uses a relational database and REST API'
      ),
      'candidate_guidance','You do not need to execute code. Explain the implementation and validation plan as if presenting a pull request.'
    );
  else
    select d.id,d.code into v_sim_competency_id,v_sim_competency_code
    from public.cnc_blueprint_competencies bc
    join public.cnc_competency_definitions d on d.id=bc.competency_id
    where bc.blueprint_id=v_blueprint_id
    order by case d.code
      when 'financial_acumen' then 1
      when 'requirements_analysis' then 2
      when 'data_interpretation' then 3
      when 'process_analysis' then 4
      when 'problem_solving' then 5
      else 6
    end,bc.sort_order
    limit 1;

    if v_sim_competency_code = 'financial_acumen' then
      v_sim_task_key := 'finance-payment-reconciliation-v1';
      v_sim_title := 'SAP S/4HANA payment proposal discrepancy';
      v_sim_type := 'finance_case';
      v_sim_instructions := 'Investigate why an open vendor invoice appears in accounts payable ageing but is excluded from an automatic payment proposal. Identify the checks you would perform, separate master-data, transaction and configuration causes, propose a controlled resolution, and define how you would test and document the result.';
      v_sim_deliverables := array[
        'Ordered investigation steps and evidence to inspect',
        'Likely master-data, document and configuration causes',
        'Controlled resolution with segregation-of-duties considerations',
        'Test cases and reconciliation evidence for sign-off'
      ];
      v_sim_scenario := jsonb_build_object(
        'context','A finance team reports that a vendor invoice is open and due, but it does not appear in the automatic payment proposal in SAP S/4HANA.',
        'facts',jsonb_build_array(
          'Company code: 1000',
          'Invoice document is posted and appears in vendor line items',
          'Baseline due date is today',
          'Payment proposal excludes the invoice',
          'The invoice line shows payment block B',
          'Vendor master payment method differs from the method expected by the payment run'
        ),
        'constraints',jsonb_build_array(
          'Do not remove a payment block without authorisation',
          'Keep an audit trail of configuration and master-data changes',
          'The business needs an explanation before the next payment run'
        )
      );
    else
      v_sim_task_key := 'business-onboarding-analysis-v1';
      v_sim_title := 'Customer onboarding conversion has dropped';
      v_sim_type := 'business_case';
      v_sim_instructions := 'Act as the business analyst. Clarify the problem and stakeholders, interpret the supplied funnel data, identify what you would validate before recommending a change, write one user story with testable acceptance criteria, and define measures for a controlled pilot.';
      v_sim_deliverables := array[
        'Clarifying questions and stakeholder map',
        'Current-state findings and data-quality checks',
        'User story with testable acceptance criteria',
        'Prioritised recommendation and pilot success measures'
      ];
      v_sim_scenario := jsonb_build_object(
        'context','A subscription business reports a drop in customer onboarding conversion and asks for a new onboarding workflow within two weeks.',
        'funnel',jsonb_build_array(
          jsonb_build_object('step','Started signup','previous_period',10000,'current_period',10000),
          jsonb_build_object('step','Verified email','previous_period',8200,'current_period',7900),
          jsonb_build_object('step','Completed profile','previous_period',7100,'current_period',6200),
          jsonb_build_object('step','Activated account','previous_period',6400,'current_period',5100)
        ),
        'conflicting_evidence',jsonb_build_array(
          'CRM dashboard shows activation conversion of 51%',
          'Finance report shows 56% for the same month',
          'A tracking event was renamed during the reporting period'
        ),
        'constraints',jsonb_build_array(
          'Only one engineering team is available',
          'The reporting discrepancy is not yet resolved',
          'The business wants measurable improvement without increasing fraud risk'
        )
      );
    end if;
  end if;

  if v_sim_competency_id is null then
    raise exception 'No approved competency is available for the work simulation';
  end if;

  insert into public.cnc_work_simulations(
    job_id,blueprint_id,competency_id,task_key,title,work_type,instructions,
    scenario,expected_deliverables,ai_policy,duration_seconds,created_by
  ) values (
    v_job_id,v_blueprint_id,v_sim_competency_id,v_sim_task_key,v_sim_title,v_sim_type,
    v_sim_instructions,v_sim_scenario,v_sim_deliverables,'permitted',1200,auth.uid()
  );

  insert into public.cnc_audit_events(
    organization_id, actor_user_id, action, resource_type, resource_id, metadata
  ) values (
    p_organization_id, auth.uid(), 'job.blueprint.created', 'job_requisition', v_job_id,
    jsonb_build_object('blueprint_id',v_blueprint_id,'version',1,'work_simulation_key',v_sim_task_key)
  );

  return jsonb_build_object(
    'job_id', v_job_id,
    'blueprint_id', v_blueprint_id,
    'version', 1,
    'status', 'draft'
  );
end;
$$;

create or replace function public.cnc_approve_blueprint(p_blueprint_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_job_id uuid;
  v_org_id uuid;
begin
  select b.job_id, j.organization_id
    into v_job_id, v_org_id
  from public.cnc_job_blueprints b
  join public.cnc_job_requisitions j on j.id = b.job_id
  where b.id = p_blueprint_id and b.status = 'draft'
  for update of b;

  if v_job_id is null then
    raise exception 'Draft blueprint not found';
  end if;
  if not private.cnc_has_org_role(v_org_id, array['owner','admin','hiring_manager']) then
    raise exception 'Only an owner, admin or hiring manager can approve a blueprint';
  end if;
  if not exists (
    select 1 from public.cnc_blueprint_competencies bc
    where bc.blueprint_id = p_blueprint_id
  ) then
    raise exception 'A blueprint must contain at least one competency';
  end if;

  update public.cnc_job_blueprints
  set status = 'approved', approved_by = auth.uid(), approved_at = now()
  where id = p_blueprint_id;

  insert into public.cnc_audit_events(
    organization_id, actor_user_id, action, resource_type, resource_id
  ) values (
    v_org_id, auth.uid(), 'blueprint.approved', 'job_blueprint', p_blueprint_id
  );

  return jsonb_build_object('blueprint_id',p_blueprint_id,'status','approved');
end;
$$;

-- Catalogue seeds: minimal cross-industry starter library.
insert into public.cnc_competency_definitions(code,name,job_family,description) values
 ('problem_solving','Problem Solving','cross_functional','Frames problems, tests hypotheses and selects defensible solutions.'),
 ('analytical_thinking','Analytical Thinking','cross_functional','Interprets evidence, identifies patterns and explains conclusions.'),
 ('communication','Job-relevant Communication','cross_functional','Explains relevant ideas clearly and responds to stakeholder needs.'),
 ('collaboration','Collaboration','cross_functional','Works constructively with others and incorporates relevant feedback.'),
 ('learning_agility','Learning Agility','cross_functional','Adapts approach when new information or constraints appear.'),
 ('java_programming','Java Programming','technology','Uses Java language features and standard libraries appropriately.'),
 ('python_programming','Python Programming','technology','Uses Python language features and standard libraries appropriately.'),
 ('data_structures_algorithms','Data Structures and Algorithms','technology','Selects and reasons about suitable data structures and algorithms.'),
 ('sql_databases','SQL and Database Design','technology','Queries, models and reasons about relational data.'),
 ('api_engineering','API Engineering','technology','Designs, tests and troubleshoots service interfaces.'),
 ('debugging_testing','Debugging and Testing','technology','Reproduces issues, identifies causes and validates fixes.'),
 ('system_design','System Design','technology','Reasons about components, scale, reliability and trade-offs.'),
 ('data_interpretation','Data Interpretation','business','Interprets data and translates findings into decisions.'),
 ('requirements_analysis','Requirements Analysis','business','Elicits, clarifies and documents business requirements.'),
 ('process_analysis','Process Analysis','business','Maps workflows, identifies bottlenecks and suggests improvements.'),
 ('financial_acumen','Financial Acumen','business','Reasons about financial concepts, transactions and controls.'),
 ('stakeholder_management','Stakeholder Management','business','Aligns stakeholders, manages expectations and communicates decisions.'),
 ('prioritisation','Prioritisation','business','Balances impact, urgency, constraints and available resources.'),
 ('customer_orientation','Customer Orientation','business','Understands customer needs and resolves issues responsibly.')
on conflict (code) do nothing;

-- RLS is enabled on every tenant-owned table.
alter table public.cnc_organizations enable row level security;
alter table public.cnc_organization_members enable row level security;
alter table public.cnc_competency_definitions enable row level security;
alter table public.cnc_job_requisitions enable row level security;
alter table public.cnc_job_blueprints enable row level security;
alter table public.cnc_blueprint_competencies enable row level security;
alter table public.cnc_work_simulations enable row level security;
alter table public.cnc_work_submissions enable row level security;

drop policy if exists cnc_work_simulations_read on public.cnc_work_simulations;
create policy cnc_work_simulations_read on public.cnc_work_simulations
for select to authenticated
using (
  exists (
    select 1 from public.cnc_job_requisitions j
    where j.id=job_id and private.cnc_is_org_member(j.organization_id)
  )
  or exists (
    select 1 from public.cnc_interview_sessions s
    where s.blueprint_id=public.cnc_work_simulations.blueprint_id and s.candidate_user_id=auth.uid()
  )
);

drop policy if exists cnc_work_submissions_read on public.cnc_work_submissions;
create policy cnc_work_submissions_read on public.cnc_work_submissions
for select to authenticated
using (
  candidate_user_id=auth.uid()
  or exists (
    select 1 from public.cnc_interview_sessions s
    where s.id=session_id and private.cnc_is_org_member(s.organization_id)
  )
);

alter table public.cnc_interview_sessions enable row level security;
alter table public.cnc_interview_turns enable row level security;
alter table public.cnc_evidence_records enable row level security;
alter table public.cnc_candidate_consents enable row level security;
alter table public.cnc_assessment_reports enable row level security;
alter table public.cnc_audit_events enable row level security;

drop policy if exists cnc_org_select on public.cnc_organizations;
create policy cnc_org_select on public.cnc_organizations
for select to authenticated using (private.cnc_is_org_member(id));

drop policy if exists cnc_org_update on public.cnc_organizations;
create policy cnc_org_update on public.cnc_organizations
for update to authenticated
using (private.cnc_has_org_role(id,array['owner','admin']))
with check (private.cnc_has_org_role(id,array['owner','admin']));

drop policy if exists cnc_members_select on public.cnc_organization_members;
create policy cnc_members_select on public.cnc_organization_members
for select to authenticated
using (user_id = auth.uid() or private.cnc_is_org_member(organization_id));

-- Membership writes are intentionally RPC-only. This prevents a member
-- with elevated access from escalating their own role through direct REST updates.

drop policy if exists cnc_competencies_read on public.cnc_competency_definitions;
create policy cnc_competencies_read on public.cnc_competency_definitions
for select to authenticated using (active = true);

drop policy if exists cnc_jobs_read on public.cnc_job_requisitions;
create policy cnc_jobs_read on public.cnc_job_requisitions
for select to authenticated using (private.cnc_is_org_member(organization_id));

drop policy if exists cnc_jobs_create on public.cnc_job_requisitions;
create policy cnc_jobs_create on public.cnc_job_requisitions
for insert to authenticated
with check (
 created_by = auth.uid()
 and private.cnc_has_org_role(organization_id,array['owner','admin','recruiter','hiring_manager'])
);

drop policy if exists cnc_jobs_update on public.cnc_job_requisitions;
create policy cnc_jobs_update on public.cnc_job_requisitions
for update to authenticated
using (private.cnc_has_org_role(organization_id,array['owner','admin','recruiter','hiring_manager']))
with check (private.cnc_has_org_role(organization_id,array['owner','admin','recruiter','hiring_manager']));

drop policy if exists cnc_jobs_candidate_read on public.cnc_job_requisitions;
create policy cnc_jobs_candidate_read on public.cnc_job_requisitions
for select to authenticated
using (exists (
  select 1 from public.cnc_interview_sessions s
  where s.job_id = id and s.candidate_user_id = auth.uid()
));

drop policy if exists cnc_blueprints_read on public.cnc_job_blueprints;
create policy cnc_blueprints_read on public.cnc_job_blueprints
for select to authenticated
using (
  exists (
    select 1 from public.cnc_job_requisitions j
    where j.id = job_id and private.cnc_is_org_member(j.organization_id)
  )
  or exists (
    select 1 from public.cnc_interview_sessions s
    where s.blueprint_id = id and s.candidate_user_id = auth.uid()
  )
);

drop policy if exists cnc_blueprints_update on public.cnc_job_blueprints;
create policy cnc_blueprints_update on public.cnc_job_blueprints
for update to authenticated
using (private.cnc_can_manage_blueprint(id))
with check (private.cnc_can_manage_blueprint(id));

drop policy if exists cnc_blueprint_competencies_read on public.cnc_blueprint_competencies;
create policy cnc_blueprint_competencies_read on public.cnc_blueprint_competencies
for select to authenticated
using (
  exists (
    select 1 from public.cnc_job_blueprints b
    where b.id = blueprint_id and exists (
      select 1 from public.cnc_job_requisitions j
      where j.id = b.job_id and private.cnc_is_org_member(j.organization_id)
    )
  )
  or exists (
    select 1 from public.cnc_interview_sessions s
    where s.blueprint_id = blueprint_id and s.candidate_user_id = auth.uid()
  )
);

drop policy if exists cnc_blueprint_competencies_manage on public.cnc_blueprint_competencies;
create policy cnc_blueprint_competencies_manage on public.cnc_blueprint_competencies
for all to authenticated
using (private.cnc_can_manage_blueprint(blueprint_id))
with check (private.cnc_can_manage_blueprint(blueprint_id));

drop policy if exists cnc_sessions_read on public.cnc_interview_sessions;
create policy cnc_sessions_read on public.cnc_interview_sessions
for select to authenticated
using (candidate_user_id = auth.uid() or private.cnc_is_org_member(organization_id));

drop policy if exists cnc_turns_read on public.cnc_interview_turns;
create policy cnc_turns_read on public.cnc_interview_turns
for select to authenticated using (private.cnc_can_access_session(session_id));

drop policy if exists cnc_evidence_read on public.cnc_evidence_records;
create policy cnc_evidence_read on public.cnc_evidence_records
for select to authenticated using (private.cnc_can_access_session(session_id));

drop policy if exists cnc_consents_select on public.cnc_candidate_consents;
create policy cnc_consents_select on public.cnc_candidate_consents
for select to authenticated
using (
 candidate_user_id = auth.uid()
 or private.cnc_is_org_member(organization_id)
);

drop policy if exists cnc_reports_read on public.cnc_assessment_reports;
create policy cnc_reports_read on public.cnc_assessment_reports
for select to authenticated
using (
  status = 'released'
  and exists (
    select 1 from public.cnc_interview_sessions s
    where s.id = session_id and s.candidate_user_id = auth.uid()
  )
  or exists (
    select 1 from public.cnc_interview_sessions s
    where s.id = session_id
      and private.cnc_is_org_member(s.organization_id)
  )
);

drop policy if exists cnc_audit_read on public.cnc_audit_events;
create policy cnc_audit_read on public.cnc_audit_events
for select to authenticated
using (organization_id is not null and private.cnc_has_org_role(organization_id,array['owner','admin','auditor']));

revoke all on function private.cnc_is_org_member(uuid) from public, anon, authenticated;
revoke all on function private.cnc_has_org_role(uuid,text[]) from public, anon, authenticated;
revoke all on function private.cnc_can_access_session(uuid) from public, anon, authenticated;
revoke all on function private.cnc_can_manage_blueprint(uuid) from public, anon, authenticated;
grant execute on function private.cnc_is_org_member(uuid) to authenticated;
grant execute on function private.cnc_has_org_role(uuid,text[]) to authenticated;
grant execute on function private.cnc_can_access_session(uuid) to authenticated;
grant execute on function private.cnc_can_manage_blueprint(uuid) to authenticated;

revoke all on function public.cnc_create_organization(text,text) from public, anon, authenticated;
revoke all on function public.cnc_create_job_with_blueprint(uuid,text,text,text,text,integer,jsonb) from public, anon, authenticated;
revoke all on function public.cnc_approve_blueprint(uuid) from public, anon, authenticated;
grant execute on function public.cnc_create_organization(text,text) to authenticated;
grant execute on function public.cnc_create_job_with_blueprint(uuid,text,text,text,text,integer,jsonb) to authenticated;
grant execute on function public.cnc_approve_blueprint(uuid) to authenticated;

revoke all on table
  public.cnc_organizations,
  public.cnc_organization_members,
  public.cnc_competency_definitions,
  public.cnc_job_requisitions,
  public.cnc_job_blueprints,
  public.cnc_blueprint_competencies,
  public.cnc_interview_sessions,
  public.cnc_interview_turns,
  public.cnc_evidence_records,
  public.cnc_candidate_consents,
  public.cnc_assessment_reports,
  public.cnc_work_simulations,
  public.cnc_work_submissions,
  public.cnc_audit_events
from anon, authenticated;

grant select, update on public.cnc_organizations to authenticated;
grant select on public.cnc_organization_members to authenticated;
grant select on public.cnc_competency_definitions to authenticated;
grant select, insert, update on public.cnc_job_requisitions to authenticated;
grant select, update on public.cnc_job_blueprints to authenticated;
grant select, insert, update, delete on public.cnc_blueprint_competencies to authenticated;
grant select on public.cnc_interview_sessions to authenticated;
grant select on public.cnc_interview_turns to authenticated;
grant select on public.cnc_evidence_records to authenticated;
grant select on public.cnc_candidate_consents to authenticated;
grant select on public.cnc_assessment_reports to authenticated;
grant select on public.cnc_work_simulations to authenticated;
grant select on public.cnc_work_submissions to authenticated;
grant select on public.cnc_audit_events to authenticated;


-- Candidate invitations and session lifecycle: candidates are tied to a
-- specific approved job blueprint and must explicitly accept assessment consent.
create table if not exists public.cnc_candidate_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.cnc_organizations(id) on delete cascade,
  job_id uuid not null references public.cnc_job_requisitions(id) on delete cascade,
  blueprint_id uuid not null references public.cnc_job_blueprints(id) on delete restrict,
  candidate_email text not null,
  candidate_user_id uuid references auth.users(id) on delete set null,
  token_hash text not null unique,
  status text not null default 'invited'
    check (status in ('invited','accepted','in_progress','completed','revoked','expired')),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (candidate_email = lower(trim(candidate_email)))
);

alter table public.cnc_candidate_invitations enable row level security;
revoke all on table public.cnc_candidate_invitations from anon, authenticated;

create index if not exists cnc_invitations_org_idx
  on public.cnc_candidate_invitations(organization_id, status, created_at desc);
create index if not exists cnc_invitations_candidate_idx
  on public.cnc_candidate_invitations(candidate_user_id, status, created_at desc);

alter table public.cnc_interview_sessions
  add column if not exists invitation_id uuid references public.cnc_candidate_invitations(id) on delete set null;

create unique index if not exists cnc_interview_sessions_invitation_unique
  on public.cnc_interview_sessions(invitation_id)
  where invitation_id is not null;


drop policy if exists cnc_invitations_read on public.cnc_candidate_invitations;
create policy cnc_invitations_read on public.cnc_candidate_invitations
for select to authenticated
using (
  candidate_user_id = auth.uid()
  or lower(candidate_email) = lower(coalesce(auth.jwt()->>'email',''))
  or private.cnc_is_org_member(organization_id)
);
revoke all on table public.cnc_candidate_invitations from anon, authenticated;
grant select (
  id,organization_id,job_id,blueprint_id,candidate_email,candidate_user_id,
  status,invited_by,expires_at,accepted_at,created_at,updated_at
) on public.cnc_candidate_invitations to authenticated;

create or replace function public.cnc_create_candidate_invitation(
  p_organization_id uuid,
  p_job_id uuid,
  p_blueprint_id uuid,
  p_candidate_email text,
  p_token_hash text,
  p_expires_at timestamptz
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_invitation_id uuid;
  v_email text := lower(trim(coalesce(p_candidate_email,'')));
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if not private.cnc_has_org_role(p_organization_id,array['owner','admin','recruiter','hiring_manager']) then
    raise exception 'Insufficient organisation permissions';
  end if;
  if v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then
    raise exception 'A valid candidate email is required';
  end if;
  if p_token_hash !~ '^[a-f0-9]{64}$' then raise exception 'Invalid invitation token'; end if;
  if p_expires_at <= now() or p_expires_at > now() + interval '30 days' then
    raise exception 'Invitation expiry must be within the next 30 days';
  end if;
  if not exists (
    select 1 from public.cnc_job_requisitions j
    join public.cnc_job_blueprints b on b.job_id = j.id
    where j.id = p_job_id and j.organization_id = p_organization_id
      and b.id = p_blueprint_id and b.status = 'approved'
  ) then raise exception 'The job and approved blueprint do not match'; end if;

  insert into public.cnc_candidate_invitations(
    organization_id,job_id,blueprint_id,candidate_email,token_hash,invited_by,expires_at
  ) values (
    p_organization_id,p_job_id,p_blueprint_id,v_email,p_token_hash,auth.uid(),p_expires_at
  ) returning id into v_invitation_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    p_organization_id,auth.uid(),'candidate.invited','candidate_invitation',v_invitation_id,
    jsonb_build_object('candidate_email',v_email,'job_id',p_job_id,'blueprint_id',p_blueprint_id)
  );

  return jsonb_build_object('invitation_id',v_invitation_id,'expires_at',p_expires_at);
end;
$$;

create or replace function public.cnc_accept_candidate_invitation(
  p_token_hash text,
  p_policy_version text
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text;
  v_invitation public.cnc_candidate_invitations%rowtype;
  v_job_title text;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select lower(email) into v_email from auth.users where id = auth.uid();
  if v_email is null then raise exception 'Verified account email is required'; end if;

  select * into v_invitation
  from public.cnc_candidate_invitations
  where token_hash = p_token_hash
  for update;

  if v_invitation.id is null then raise exception 'Invitation not found'; end if;
  if v_invitation.expires_at <= now() then
    update public.cnc_candidate_invitations set status='expired',updated_at=now() where id=v_invitation.id;
    raise exception 'Invitation has expired';
  end if;
  if lower(v_invitation.candidate_email) <> v_email then
    raise exception 'Sign in with the email address that received this invitation';
  end if;
  if v_invitation.status in ('accepted','in_progress') and v_invitation.candidate_user_id = auth.uid() then
    select title into v_job_title from public.cnc_job_requisitions where id=v_invitation.job_id;
    return jsonb_build_object(
      'invitation_id',v_invitation.id,
      'job_id',v_invitation.job_id,
      'job_title',v_job_title,
      'organization_id',v_invitation.organization_id,
      'status',v_invitation.status
    );
  end if;
  if v_invitation.status <> 'invited' then raise exception 'Invitation is no longer available'; end if;
  if char_length(coalesce(p_policy_version,'')) < 1 then raise exception 'Assessment policy version is required'; end if;

  update public.cnc_candidate_invitations
  set candidate_user_id=auth.uid(),status='accepted',accepted_at=now(),updated_at=now()
  where id=v_invitation.id;

  insert into public.cnc_candidate_consents(
    candidate_user_id,organization_id,consent_type,policy_version,granted
  ) values (
    auth.uid(),v_invitation.organization_id,'assessment_processing',p_policy_version,true
  );

  select title into v_job_title from public.cnc_job_requisitions where id=v_invitation.job_id;

  return jsonb_build_object(
    'invitation_id',v_invitation.id,
    'job_id',v_invitation.job_id,
    'job_title',v_job_title,
    'organization_id',v_invitation.organization_id,
    'status','accepted'
  );
end;
$$;

create or replace function public.cnc_start_candidate_interview(p_invitation_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_invitation public.cnc_candidate_invitations%rowtype;
  v_time_budget integer;
  v_session_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;

  select * into v_invitation
  from public.cnc_candidate_invitations
  where id=p_invitation_id and candidate_user_id=auth.uid()
  for update;

  if v_invitation.id is null then raise exception 'Accepted invitation not found'; end if;
  if v_invitation.expires_at <= now() then raise exception 'Invitation has expired'; end if;
  if v_invitation.status not in ('accepted','in_progress') then
    raise exception 'Invitation is not ready for an interview';
  end if;
  if not exists (
    select 1 from public.cnc_candidate_consents c
    where c.candidate_user_id=auth.uid()
      and c.organization_id=v_invitation.organization_id
      and c.consent_type='assessment_processing'
      and c.granted=true and c.revoked_at is null
  ) then raise exception 'Assessment consent is required'; end if;

  if v_invitation.status = 'in_progress' then
    select id into v_session_id from public.cnc_interview_sessions
    where invitation_id = v_invitation.id and candidate_user_id = auth.uid();
    if v_session_id is not null then
      return jsonb_build_object('session_id',v_session_id,'status','in_progress','resumed',true);
    end if;
  end if;

  select time_budget_seconds into v_time_budget
  from public.cnc_job_blueprints where id=v_invitation.blueprint_id and status='approved';

  if v_time_budget is null then raise exception 'The approved assessment blueprint is unavailable'; end if;

  insert into public.cnc_interview_sessions(
    organization_id,job_id,blueprint_id,candidate_user_id,invitation_id,status,
    time_budget_seconds,started_at,created_by
  ) values (
    v_invitation.organization_id,v_invitation.job_id,v_invitation.blueprint_id,
    auth.uid(),v_invitation.id,'in_progress',v_time_budget,now(),v_invitation.invited_by
  ) returning id into v_session_id;

  update public.cnc_candidate_invitations
  set status='in_progress',updated_at=now()
  where id=v_invitation.id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id
  ) values (
    v_invitation.organization_id,auth.uid(),'interview.started','interview_session',v_session_id
  );

  return jsonb_build_object(
    'session_id',v_session_id,
    'status','in_progress',
    'time_budget_seconds',v_time_budget
  );
end;
$$;

create or replace function public.cnc_create_interview_turn(
  p_session_id uuid,
  p_competency_code text,
  p_question_type text,
  p_prompt text,
  p_difficulty_level integer,
  p_next_action jsonb
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session public.cnc_interview_sessions%rowtype;
  v_competency_id uuid;
  v_blueprint_competency_id uuid;
  v_turn_number integer;
  v_turn_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into v_session
  from public.cnc_interview_sessions
  where id=p_session_id and candidate_user_id=auth.uid()
  for update;

  if v_session.id is null then raise exception 'Interview session not found'; end if;
  if v_session.status <> 'in_progress' then raise exception 'Interview session is not active'; end if;
  if now() >= v_session.started_at + make_interval(secs => v_session.time_budget_seconds) then
    raise exception 'Interview time budget has expired';
  end if;
  if p_question_type not in ('anchor','probe','application','challenge','clarification') then
    raise exception 'Unsupported interview question type';
  end if;
  if char_length(trim(coalesce(p_prompt,''))) not between 1 and 1200 then
    raise exception 'Prompt must be 1–1,200 characters';
  end if;

  select id into v_competency_id
  from public.cnc_competency_definitions where code=p_competency_code and active=true;
  if v_competency_id is null then raise exception 'Unknown competency'; end if;

  select id into v_blueprint_competency_id
  from public.cnc_blueprint_competencies
  where blueprint_id=v_session.blueprint_id and competency_id=v_competency_id;
  if v_blueprint_competency_id is null then raise exception 'Competency is outside the approved blueprint'; end if;

  select coalesce(max(turn_number),0)+1 into v_turn_number
  from public.cnc_interview_turns where session_id=p_session_id;

  if v_turn_number > (select max_turns from public.cnc_job_blueprints where id=v_session.blueprint_id) then
    raise exception 'Interview turn limit has been reached';
  end if;

  insert into public.cnc_interview_turns(
    session_id,turn_number,competency_id,competency_code,question_type,
    prompt,difficulty_level,next_action
  ) values (
    p_session_id,v_turn_number,v_competency_id,p_competency_code,p_question_type,
    trim(p_prompt),p_difficulty_level,p_next_action
  ) returning id into v_turn_id;

  return jsonb_build_object('turn_id',v_turn_id,'turn_number',v_turn_number);
end;
$$;

create or replace function public.cnc_submit_interview_response(
  p_turn_id uuid,
  p_response_text text,
  p_transcript_confidence numeric
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session_id uuid;
  v_candidate_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if char_length(trim(coalesce(p_response_text,''))) < 1 then raise exception 'Response text is required'; end if;
  if char_length(p_response_text) > 20000 then raise exception 'Response exceeds 20,000 characters'; end if;
  if p_transcript_confidence is not null and (p_transcript_confidence < 0 or p_transcript_confidence > 1) then
    raise exception 'Transcript confidence must be between 0 and 1';
  end if;

  select s.id,s.candidate_user_id into v_session_id,v_candidate_id
  from public.cnc_interview_turns t
  join public.cnc_interview_sessions s on s.id=t.session_id
  where t.id=p_turn_id and s.candidate_user_id=auth.uid() and s.status='in_progress'
    and t.response_text is null
    and now() < s.started_at + make_interval(secs => s.time_budget_seconds);

  if v_session_id is null then raise exception 'Open interview turn not found'; end if;

  update public.cnc_interview_turns
  set response_text=trim(p_response_text),
      transcript_confidence=p_transcript_confidence,
      answered_at=now(),
      evaluation_status=case
        when p_transcript_confidence is not null and p_transcript_confidence < 0.72
          then 'not_evaluable'
        else 'pending_review'
      end
  where id=p_turn_id;

  return jsonb_build_object(
    'turn_id',p_turn_id,
    'evaluation_status',case
      when p_transcript_confidence is not null and p_transcript_confidence < 0.72
        then 'not_evaluable'
      else 'pending_review'
    end
  );
end;
$$;

create or replace function public.cnc_record_reviewer_evidence(
  p_turn_id uuid,
  p_status text,
  p_proficiency_level integer,
  p_confidence numeric,
  p_summary text,
  p_supporting_excerpt text,
  p_evaluator_version text default 'human-review-v1'
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session public.cnc_interview_sessions%rowtype;
  v_turn public.cnc_interview_turns%rowtype;
  v_org_role text;
  v_blueprint_competency_id uuid;
  v_evidence_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if p_status not in ('insufficient','partial','demonstrated','not_demonstrated') then
    raise exception 'Invalid evidence status';
  end if;
  if p_status = 'insufficient' then
    if p_proficiency_level is not null then
      raise exception 'Insufficient evidence must not receive a proficiency level';
    end if;
  elsif p_proficiency_level is null or p_proficiency_level not between 1 and 4 then
    raise exception 'Proficiency level must be 1–4 for scoreable evidence';
  end if;
  if p_confidence is not null and (p_confidence < 0 or p_confidence > 1) then raise exception 'Confidence must be between 0 and 1'; end if;
  if char_length(trim(coalesce(p_summary,''))) not between 1 and 2000 then
    raise exception 'Evidence summary is required';
  end if;

  select * into v_turn from public.cnc_interview_turns where id=p_turn_id;
  if v_turn.id is null or v_turn.response_text is null then raise exception 'Answered interview turn not found'; end if;
  if v_turn.evaluation_status <> 'pending_review' then
    raise exception 'This response is not awaiting reviewer evidence';
  end if;
  if v_turn.transcript_confidence is not null and v_turn.transcript_confidence < 0.72 then
    raise exception 'Transcript confidence is too low; the candidate must clarify the response first';
  end if;
  select * into v_session from public.cnc_interview_sessions where id=v_turn.session_id;
  if v_session.id is null then raise exception 'Interview session not found'; end if;

  select role into v_org_role from public.cnc_organization_members
  where organization_id=v_session.organization_id and user_id=auth.uid()
    and role in ('owner','admin','hiring_manager','reviewer')
  limit 1;
  if v_org_role is null then raise exception 'Reviewer permissions are required'; end if;

  select id into v_blueprint_competency_id
  from public.cnc_blueprint_competencies
  where blueprint_id=v_session.blueprint_id and competency_id=v_turn.competency_id;
  if v_blueprint_competency_id is null then raise exception 'Turn competency is not in the blueprint'; end if;

  insert into public.cnc_evidence_records(
    session_id,turn_id,blueprint_competency_id,evidence_type,status,
    proficiency_level,confidence,summary,supporting_excerpt,evaluator_version,reviewed_by,reviewed_at
  ) values (
    v_session.id,v_turn.id,v_blueprint_competency_id,'voice_answer',p_status,
    p_proficiency_level,p_confidence,trim(p_summary),p_supporting_excerpt,
    p_evaluator_version,auth.uid(),now()
  ) returning id into v_evidence_id;

  update public.cnc_interview_turns
  set evaluation_status='evaluated',
      evaluation=jsonb_build_object(
        'status',p_status,
        'proficiencyLevel',p_proficiency_level,
        'confidence',p_confidence,
        'summary',trim(p_summary)
      ),
      evaluator_version=p_evaluator_version
  where id=p_turn_id;

  return jsonb_build_object('evidence_id',v_evidence_id,'status',p_status);
end;
$$;

revoke all on function public.cnc_create_candidate_invitation(uuid,uuid,uuid,text,text,timestamptz) from public, anon, authenticated;
revoke all on function public.cnc_accept_candidate_invitation(text,text) from public, anon, authenticated;
revoke all on function public.cnc_start_candidate_interview(uuid) from public, anon, authenticated;
revoke all on function public.cnc_create_interview_turn(uuid,text,text,text,integer,jsonb) from public, anon, authenticated;
revoke all on function public.cnc_submit_interview_response(uuid,text,numeric) from public, anon, authenticated;
revoke all on function public.cnc_record_reviewer_evidence(uuid,text,integer,numeric,text,text,text) from public, anon, authenticated;

grant execute on function public.cnc_create_candidate_invitation(uuid,uuid,uuid,text,text,timestamptz) to authenticated;
grant execute on function public.cnc_accept_candidate_invitation(text,text) to authenticated;
grant execute on function public.cnc_start_candidate_interview(uuid) to authenticated;
grant execute on function public.cnc_create_interview_turn(uuid,text,text,text,integer,jsonb) to authenticated;
grant execute on function public.cnc_submit_interview_response(uuid,text,numeric) to authenticated;
grant execute on function public.cnc_record_reviewer_evidence(uuid,text,integer,numeric,text,text,text) to authenticated;

create or replace function public.cnc_complete_candidate_interview(p_session_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_org_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;

  update public.cnc_interview_sessions
  set status='completed',completed_at=now(),updated_at=now()
  where id=p_session_id and candidate_user_id=auth.uid() and status='in_progress'
  returning organization_id into v_org_id;

  if v_org_id is null then raise exception 'Active interview session not found'; end if;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id
  ) values (
    v_org_id,auth.uid(),'interview.completed','interview_session',p_session_id
  );
  update public.cnc_candidate_invitations
  set status='completed',updated_at=now()
  where id=(select invitation_id from public.cnc_interview_sessions where id=p_session_id);


  return jsonb_build_object('session_id',p_session_id,'status','completed');
end;
$$;

revoke all on function public.cnc_complete_candidate_interview(uuid) from public, anon, authenticated;
grant execute on function public.cnc_complete_candidate_interview(uuid) to authenticated;


-- Evidence report lifecycle. Reports are evidence led; no aggregate hireability
-- score is computed here. Candidate access is limited to released reports.
create or replace function public.cnc_generate_assessment_report(p_session_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session public.cnc_interview_sessions%rowtype;
  v_job public.cnc_job_requisitions%rowtype;
  v_blueprint public.cnc_job_blueprints%rowtype;
  v_report jsonb;
  v_report_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;

  select * into v_session
  from public.cnc_interview_sessions
  where id=p_session_id;

  if v_session.id is null then raise exception 'Interview session not found'; end if;
  if v_session.status <> 'completed' then raise exception 'Interview must be completed before report generation'; end if;
  if not private.cnc_has_org_role(v_session.organization_id,array['owner','admin','hiring_manager','reviewer']) then
    raise exception 'Reviewer permissions are required';
  end if;

  select * into v_job from public.cnc_job_requisitions where id=v_session.job_id;
  select * into v_blueprint from public.cnc_job_blueprints where id=v_session.blueprint_id;

  select jsonb_build_object(
    'schema_version','1.0',
    'session_id',v_session.id,
    'job',jsonb_build_object(
      'id',v_job.id,
      'title',v_job.title,
      'job_family',v_job.job_family,
      'seniority',v_job.seniority
    ),
    'blueprint',jsonb_build_object(
      'id',v_blueprint.id,
      'version',v_blueprint.version,
      'approved_at',v_blueprint.approved_at
    ),
    'generated_at',now(),
    'completed_at',v_session.completed_at,
    'competencies',coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'code',d.code,
          'name',d.name,
          'importance',bc.importance,
          'minimum_level',bc.minimum_level,
          'weight',bc.weight,
          'evidence_status',
            case
              when coalesce(ev.evidence_count,0)=0 then 'not_assessed'
              when ev.latest_status='insufficient' then 'insufficient_evidence'
              else ev.latest_status
            end,
          'evidence_count',coalesce(ev.evidence_count,0),
          'latest_proficiency_level',ev.latest_level,
          'latest_confidence',ev.latest_confidence,
          'latest_summary',ev.latest_summary,
          'evidence',coalesce(ev.evidence_items,'[]'::jsonb)
        ) order by bc.sort_order
      )
      from public.cnc_blueprint_competencies bc
      join public.cnc_competency_definitions d on d.id=bc.competency_id
      left join lateral (
        select
          count(*) as evidence_count,
          (array_agg(e.status order by e.created_at desc))[1] as latest_status,
          (array_agg(e.proficiency_level order by e.created_at desc))[1] as latest_level,
          (array_agg(e.confidence order by e.created_at desc))[1] as latest_confidence,
          (array_agg(e.summary order by e.created_at desc))[1] as latest_summary,
          jsonb_agg(
            jsonb_build_object(
              'status',e.status,
              'proficiency_level',e.proficiency_level,
              'confidence',e.confidence,
              'summary',e.summary,
              'supporting_excerpt',e.supporting_excerpt,
              'evaluator_version',e.evaluator_version,
              'reviewed_at',e.reviewed_at
            ) order by e.created_at
          ) as evidence_items
        from public.cnc_evidence_records e
        where e.session_id=v_session.id
          and e.blueprint_competency_id=bc.id
      ) ev on true
      where bc.blueprint_id=v_blueprint.id
    ),'[]'::jsonb),
    'turns',coalesce((
      select jsonb_agg(jsonb_build_object(
        'turn_number',t.turn_number,
        'competency_code',t.competency_code,
        'question_type',t.question_type,
        'prompt',t.prompt,
        'response_text',t.response_text,
        'transcript_confidence',t.transcript_confidence,
        'evaluation_status',t.evaluation_status,
        'evaluation',t.evaluation
      ) order by t.turn_number)
      from public.cnc_interview_turns t
      where t.session_id=v_session.id
    ),'[]'::jsonb),
    'governance',jsonb_build_object(
      'decision_owner','human_reviewer',
      'automated_hiring_decision',false,
      'voice_accent_or_emotion_scoring',false
    )
  ) into v_report;

  insert into public.cnc_assessment_reports(session_id,report,status,generated_at)
  values (v_session.id,v_report,'draft',now())
  on conflict (session_id) do update
    set report=excluded.report,generated_at=excluded.generated_at
    where public.cnc_assessment_reports.status='draft'
  returning id into v_report_id;

  if v_report_id is null then
    raise exception 'This report has already moved beyond draft and cannot be regenerated';
  end if;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    v_session.organization_id,auth.uid(),'report.generated','assessment_report',v_report_id,
    jsonb_build_object('session_id',v_session.id)
  );

  return jsonb_build_object('report_id',v_report_id,'status','draft','report',v_report);
end;
$$;

create or replace function public.cnc_review_assessment_report(p_report_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session public.cnc_interview_sessions%rowtype;
  v_report public.cnc_assessment_reports%rowtype;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into v_report from public.cnc_assessment_reports where id=p_report_id for update;
  if v_report.id is null then raise exception 'Assessment report not found'; end if;
  select * into v_session from public.cnc_interview_sessions where id=v_report.session_id;
  if not private.cnc_has_org_role(v_session.organization_id,array['owner','admin','hiring_manager','reviewer']) then
    raise exception 'Reviewer permissions are required';
  end if;
  if v_report.status <> 'draft' then raise exception 'Only draft reports can be reviewed'; end if;

  update public.cnc_assessment_reports
  set status='reviewed',reviewed_by=auth.uid(),reviewed_at=now()
  where id=p_report_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id
  ) values (
    v_session.organization_id,auth.uid(),'report.reviewed','assessment_report',p_report_id
  );

  return jsonb_build_object('report_id',p_report_id,'status','reviewed');
end;
$$;

create or replace function public.cnc_release_assessment_report(p_report_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session public.cnc_interview_sessions%rowtype;
  v_report public.cnc_assessment_reports%rowtype;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into v_report from public.cnc_assessment_reports where id=p_report_id for update;
  if v_report.id is null then raise exception 'Assessment report not found'; end if;
  select * into v_session from public.cnc_interview_sessions where id=v_report.session_id;
  if not private.cnc_has_org_role(v_session.organization_id,array['owner','admin','hiring_manager']) then
    raise exception 'Only an owner, admin or hiring manager can release a report';
  end if;
  if v_report.status <> 'reviewed' then raise exception 'A report must be reviewed before release'; end if;

  update public.cnc_assessment_reports
  set status='released',released_at=now()
  where id=p_report_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id
  ) values (
    v_session.organization_id,auth.uid(),'report.released','assessment_report',p_report_id
  );

  return jsonb_build_object('report_id',p_report_id,'status','released');
end;
$$;

revoke all on function public.cnc_generate_assessment_report(uuid) from public, anon, authenticated;
revoke all on function public.cnc_review_assessment_report(uuid) from public, anon, authenticated;
revoke all on function public.cnc_release_assessment_report(uuid) from public, anon, authenticated;
grant execute on function public.cnc_generate_assessment_report(uuid) to authenticated;
grant execute on function public.cnc_review_assessment_report(uuid) to authenticated;
grant execute on function public.cnc_release_assessment_report(uuid) to authenticated;


create or replace function public.cnc_submit_work_simulation(
  p_session_id uuid,
  p_simulation_id uuid,
  p_response jsonb
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_session public.cnc_interview_sessions%rowtype;
  v_simulation public.cnc_work_simulations%rowtype;
  v_submission_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if jsonb_typeof(p_response) <> 'object' then raise exception 'Work simulation response must be a JSON object'; end if;
  if char_length(trim(coalesce(p_response->>'response',''))) not between 1 and 20000 then
    raise exception 'Work simulation response must be 1–20,000 characters';
  end if;

  select * into v_session
  from public.cnc_interview_sessions
  where id=p_session_id and candidate_user_id=auth.uid()
  for update;
  if v_session.id is null then raise exception 'Interview session not found'; end if;
  if v_session.status <> 'in_progress' then raise exception 'Interview session is not active'; end if;
  if now() >= v_session.started_at + make_interval(secs => v_session.time_budget_seconds) then
    raise exception 'Interview time budget has expired';
  end if;

  select * into v_simulation
  from public.cnc_work_simulations
  where id=p_simulation_id and job_id=v_session.job_id
    and blueprint_id=v_session.blueprint_id and active=true;
  if v_simulation.id is null then raise exception 'Work simulation is not part of this approved job blueprint'; end if;

  insert into public.cnc_work_submissions(
    simulation_id,session_id,candidate_user_id,response,status,submitted_at
  ) values (
    v_simulation.id,v_session.id,auth.uid(),p_response,'pending_review',now()
  )
  on conflict (simulation_id,session_id) do update
    set response=excluded.response,submitted_at=excluded.submitted_at,updated_at=now()
    where public.cnc_work_submissions.status='pending_review'
  returning id into v_submission_id;

  if v_submission_id is null then
    raise exception 'This work simulation has already been reviewed and cannot be edited';
  end if;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    v_session.organization_id,auth.uid(),'work_simulation.submitted','work_submission',v_submission_id,
    jsonb_build_object('simulation_id',v_simulation.id,'task_key',v_simulation.task_key)
  );

  return jsonb_build_object('submission_id',v_submission_id,'status','pending_review');
end;
$$;

create or replace function public.cnc_record_work_submission_evidence(
  p_submission_id uuid,
  p_status text,
  p_proficiency_level integer,
  p_confidence numeric,
  p_summary text,
  p_supporting_excerpt text,
  p_evaluator_version text default 'human-review-v1'
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_submission public.cnc_work_submissions%rowtype;
  v_session public.cnc_interview_sessions%rowtype;
  v_simulation public.cnc_work_simulations%rowtype;
  v_blueprint_competency_id uuid;
  v_evidence_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if p_status not in ('insufficient','partial','demonstrated','not_demonstrated') then
    raise exception 'Invalid evidence status';
  end if;
  if p_status = 'insufficient' then
    if p_proficiency_level is not null then
      raise exception 'Insufficient evidence must not receive a proficiency level';
    end if;
  elsif p_proficiency_level is null or p_proficiency_level not between 1 and 4 then
    raise exception 'Proficiency level must be 1–4 for scoreable evidence';
  end if;
  if p_confidence is not null and (p_confidence < 0 or p_confidence > 1) then
    raise exception 'Confidence must be between 0 and 1';
  end if;
  if char_length(trim(coalesce(p_summary,''))) not between 1 and 2000 then
    raise exception 'Evidence summary is required';
  end if;

  select * into v_submission
  from public.cnc_work_submissions
  where id=p_submission_id
  for update;
  if v_submission.id is null then raise exception 'Work submission not found'; end if;
  if v_submission.status <> 'pending_review' then raise exception 'Work submission has already been reviewed'; end if;

  select * into v_session
  from public.cnc_interview_sessions
  where id=v_submission.session_id;
  if v_session.id is null then raise exception 'Interview session not found'; end if;
  if not private.cnc_has_org_role(v_session.organization_id,array['owner','admin','hiring_manager','reviewer']) then
    raise exception 'Reviewer permissions are required';
  end if;

  select * into v_simulation
  from public.cnc_work_simulations
  where id=v_submission.simulation_id;
  if v_simulation.id is null then raise exception 'Work simulation not found'; end if;

  select id into v_blueprint_competency_id
  from public.cnc_blueprint_competencies
  where blueprint_id=v_session.blueprint_id
    and competency_id=v_simulation.competency_id;
  if v_blueprint_competency_id is null then raise exception 'Simulation competency is outside the approved blueprint'; end if;

  insert into public.cnc_evidence_records(
    session_id,turn_id,blueprint_competency_id,evidence_type,status,
    proficiency_level,confidence,summary,supporting_excerpt,evaluator_version,reviewed_by,reviewed_at
  ) values (
    v_session.id,null,v_blueprint_competency_id,'simulation_action',p_status,
    p_proficiency_level,p_confidence,trim(p_summary),p_supporting_excerpt,
    p_evaluator_version,auth.uid(),now()
  ) returning id into v_evidence_id;

  update public.cnc_work_submissions
  set status='reviewed',reviewer_user_id=auth.uid(),reviewed_at=now(),updated_at=now()
  where id=p_submission_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    v_session.organization_id,auth.uid(),'work_simulation.reviewed','work_submission',p_submission_id,
    jsonb_build_object('evidence_id',v_evidence_id,'status',p_status)
  );

  return jsonb_build_object('evidence_id',v_evidence_id,'status',p_status);
end;
$$;

revoke all on function public.cnc_submit_work_simulation(uuid,uuid,jsonb) from public, anon, authenticated;
revoke all on function public.cnc_record_work_submission_evidence(uuid,text,integer,numeric,text,text,text) from public, anon, authenticated;
grant execute on function public.cnc_submit_work_simulation(uuid,uuid,jsonb) to authenticated;
grant execute on function public.cnc_record_work_submission_evidence(uuid,text,integer,numeric,text,text,text) to authenticated;
