-- CrackNCode enterprise/adaptive foundation.
-- Non-destructive migration: all new objects use the cnc_ prefix.
-- Apply to Supabase only after reviewing the migration for the target project.

create extension if not exists pgcrypto;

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
create or replace function public.cnc_is_org_member(p_organization_id uuid)
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.cnc_organization_members m
    where m.organization_id = p_organization_id
      and m.user_id = auth.uid()
  );
$$;

create or replace function public.cnc_has_org_role(p_organization_id uuid, p_roles text[])
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.cnc_organization_members m
    where m.organization_id = p_organization_id
      and m.user_id = auth.uid()
      and m.role = any(p_roles)
  );
$$;

create or replace function public.cnc_can_access_session(p_session_id uuid)
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.cnc_interview_sessions s
    where s.id = p_session_id
      and (s.candidate_user_id = auth.uid() or public.cnc_is_org_member(s.organization_id))
  );
$$;

create or replace function public.cnc_can_manage_blueprint(p_blueprint_id uuid)
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.cnc_job_blueprints b
    join public.cnc_job_requisitions j on j.id = b.job_id
    where b.id = p_blueprint_id
      and b.status = 'draft'
      and public.cnc_has_org_role(j.organization_id, array['owner','admin','recruiter','hiring_manager'])
  );
$$;

-- Atomically create an organisation and make the caller its owner.
create or replace function public.cnc_create_organization(p_name text, p_slug text)
returns uuid
language plpgsql security definer
set search_path = public, pg_temp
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
set search_path = public, pg_temp
as $$
declare
  v_job_id uuid;
  v_blueprint_id uuid;
  v_competency jsonb;
  v_competency_id uuid;
  v_index integer := 0;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;
  if not public.cnc_has_org_role(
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
    select id into v_competency_id
    from public.cnc_competency_definitions
    where code = v_competency->>'code' and active = true;

    if v_competency_id is null then
      raise exception 'Unknown or inactive competency code: %', v_competency->>'code';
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

  insert into public.cnc_audit_events(
    organization_id, actor_user_id, action, resource_type, resource_id, metadata
  ) values (
    p_organization_id, auth.uid(), 'job.blueprint.created', 'job_requisition', v_job_id,
    jsonb_build_object('blueprint_id',v_blueprint_id,'version',1)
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
set search_path = public, pg_temp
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
  if not public.cnc_has_org_role(v_org_id, array['owner','admin','hiring_manager']) then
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
alter table public.cnc_interview_sessions enable row level security;
alter table public.cnc_interview_turns enable row level security;
alter table public.cnc_evidence_records enable row level security;
alter table public.cnc_candidate_consents enable row level security;
alter table public.cnc_assessment_reports enable row level security;
alter table public.cnc_audit_events enable row level security;

drop policy if exists cnc_org_select on public.cnc_organizations;
create policy cnc_org_select on public.cnc_organizations
for select to authenticated using (public.cnc_is_org_member(id));

drop policy if exists cnc_org_update on public.cnc_organizations;
create policy cnc_org_update on public.cnc_organizations
for update to authenticated
using (public.cnc_has_org_role(id,array['owner','admin']))
with check (public.cnc_has_org_role(id,array['owner','admin']));

drop policy if exists cnc_members_select on public.cnc_organization_members;
create policy cnc_members_select on public.cnc_organization_members
for select to authenticated
using (user_id = auth.uid() or public.cnc_is_org_member(organization_id));

-- Membership writes are intentionally RPC-only. This prevents a member
-- with elevated access from escalating their own role through direct REST updates.

drop policy if exists cnc_competencies_read on public.cnc_competency_definitions;
create policy cnc_competencies_read on public.cnc_competency_definitions
for select to authenticated using (active = true);

drop policy if exists cnc_jobs_read on public.cnc_job_requisitions;
create policy cnc_jobs_read on public.cnc_job_requisitions
for select to authenticated using (public.cnc_is_org_member(organization_id));

drop policy if exists cnc_jobs_create on public.cnc_job_requisitions;
create policy cnc_jobs_create on public.cnc_job_requisitions
for insert to authenticated
with check (
 created_by = auth.uid()
 and public.cnc_has_org_role(organization_id,array['owner','admin','recruiter','hiring_manager'])
);

drop policy if exists cnc_jobs_update on public.cnc_job_requisitions;
create policy cnc_jobs_update on public.cnc_job_requisitions
for update to authenticated
using (public.cnc_has_org_role(organization_id,array['owner','admin','recruiter','hiring_manager']))
with check (public.cnc_has_org_role(organization_id,array['owner','admin','recruiter','hiring_manager']));

drop policy if exists cnc_blueprints_read on public.cnc_job_blueprints;
create policy cnc_blueprints_read on public.cnc_job_blueprints
for select to authenticated
using (exists (
 select 1 from public.cnc_job_requisitions j
 where j.id = job_id and public.cnc_is_org_member(j.organization_id)
));

drop policy if exists cnc_blueprints_update on public.cnc_job_blueprints;
create policy cnc_blueprints_update on public.cnc_job_blueprints
for update to authenticated
using (public.cnc_can_manage_blueprint(id))
with check (public.cnc_can_manage_blueprint(id));

drop policy if exists cnc_blueprint_competencies_read on public.cnc_blueprint_competencies;
create policy cnc_blueprint_competencies_read on public.cnc_blueprint_competencies
for select to authenticated
using (exists (
 select 1 from public.cnc_job_blueprints b
 where b.id = blueprint_id and exists (
  select 1 from public.cnc_job_requisitions j
  where j.id = b.job_id and public.cnc_is_org_member(j.organization_id)
 )
));

drop policy if exists cnc_blueprint_competencies_manage on public.cnc_blueprint_competencies;
create policy cnc_blueprint_competencies_manage on public.cnc_blueprint_competencies
for all to authenticated
using (public.cnc_can_manage_blueprint(blueprint_id))
with check (public.cnc_can_manage_blueprint(blueprint_id));

drop policy if exists cnc_sessions_read on public.cnc_interview_sessions;
create policy cnc_sessions_read on public.cnc_interview_sessions
for select to authenticated
using (candidate_user_id = auth.uid() or public.cnc_is_org_member(organization_id));

drop policy if exists cnc_turns_read on public.cnc_interview_turns;
create policy cnc_turns_read on public.cnc_interview_turns
for select to authenticated using (public.cnc_can_access_session(session_id));

drop policy if exists cnc_evidence_read on public.cnc_evidence_records;
create policy cnc_evidence_read on public.cnc_evidence_records
for select to authenticated using (public.cnc_can_access_session(session_id));

drop policy if exists cnc_consents_select on public.cnc_candidate_consents;
create policy cnc_consents_select on public.cnc_candidate_consents
for select to authenticated
using (
 candidate_user_id = auth.uid()
 or public.cnc_is_org_member(organization_id)
);

drop policy if exists cnc_reports_read on public.cnc_assessment_reports;
create policy cnc_reports_read on public.cnc_assessment_reports
for select to authenticated
using (exists (
 select 1 from public.cnc_interview_sessions s
 where s.id = session_id
 and (s.candidate_user_id = auth.uid() or public.cnc_is_org_member(s.organization_id))
));

drop policy if exists cnc_audit_read on public.cnc_audit_events;
create policy cnc_audit_read on public.cnc_audit_events
for select to authenticated
using (organization_id is not null and public.cnc_has_org_role(organization_id,array['owner','admin','auditor']));

revoke all on function public.cnc_is_org_member(uuid) from public;
revoke all on function public.cnc_has_org_role(uuid,text[]) from public;
revoke all on function public.cnc_can_access_session(uuid) from public;
revoke all on function public.cnc_can_manage_blueprint(uuid) from public;
grant execute on function public.cnc_is_org_member(uuid) to authenticated;
grant execute on function public.cnc_has_org_role(uuid,text[]) to authenticated;
grant execute on function public.cnc_can_access_session(uuid) to authenticated;
grant execute on function public.cnc_can_manage_blueprint(uuid) to authenticated;

revoke all on function public.cnc_create_organization(text,text) from public;
revoke all on function public.cnc_create_job_with_blueprint(uuid,text,text,text,text,integer,jsonb) from public;
revoke all on function public.cnc_approve_blueprint(uuid) from public;
grant execute on function public.cnc_create_organization(text,text) to authenticated;
grant execute on function public.cnc_create_job_with_blueprint(uuid,text,text,text,text,integer,jsonb) to authenticated;
grant execute on function public.cnc_approve_blueprint(uuid) to authenticated;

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
grant select on public.cnc_audit_events to authenticated;
