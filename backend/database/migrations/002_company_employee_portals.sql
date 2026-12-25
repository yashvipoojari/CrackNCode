-- Separate company and employee portals:
-- job publishing, immutable assessment blueprint versions, and candidate applications.

create table if not exists public.cnc_job_applications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.cnc_organizations(id) on delete cascade,
  job_id uuid not null references public.cnc_job_requisitions(id) on delete cascade,
  candidate_user_id uuid not null references auth.users(id) on delete cascade,
  candidate_email text not null,
  cover_note text not null default '',
  status text not null default 'submitted'
    check (status in ('submitted','under_review','shortlisted','invited','rejected','withdrawn')),
  company_note text,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (job_id,candidate_user_id)
);

create index if not exists cnc_job_applications_org_status_idx
  on public.cnc_job_applications(organization_id,status,created_at desc);
create index if not exists cnc_job_applications_candidate_idx
  on public.cnc_job_applications(candidate_user_id,created_at desc);
create index if not exists cnc_job_applications_job_idx
  on public.cnc_job_applications(job_id,status,created_at desc);

alter table public.cnc_job_applications enable row level security;
revoke all on table public.cnc_job_applications from anon,authenticated;
grant select on public.cnc_job_applications to authenticated;

drop policy if exists cnc_jobs_published_read on public.cnc_job_requisitions;
create policy cnc_jobs_published_read on public.cnc_job_requisitions
for select to authenticated
using (
  status = 'open'
  and exists (
    select 1
    from public.cnc_job_blueprints b
    where b.job_id = cnc_job_requisitions.id
      and b.status = 'approved'
      and b.version = (
        select max(b2.version)
        from public.cnc_job_blueprints b2
        where b2.job_id = cnc_job_requisitions.id
      )
  )
);

drop policy if exists cnc_job_applications_read on public.cnc_job_applications;
create policy cnc_job_applications_read on public.cnc_job_applications
for select to authenticated
using (
  candidate_user_id = (select auth.uid())
  or private.cnc_is_org_member(organization_id)
);

create or replace function public.cnc_update_job_with_blueprint(
  p_organization_id uuid,
  p_job_id uuid,
  p_title text,
  p_job_family text,
  p_description text,
  p_seniority text,
  p_employment_type text,
  p_location text,
  p_time_budget_seconds integer,
  p_competencies jsonb
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_job public.cnc_job_requisitions%rowtype;
  v_previous_blueprint_id uuid;
  v_blueprint_id uuid;
  v_version integer;
  v_competency jsonb;
  v_competency_id uuid;
  v_competency_family text;
  v_index integer := 0;
  v_sim public.cnc_work_simulations%rowtype;
  v_sim_competency_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if not private.cnc_has_org_role(
    p_organization_id,array['owner','admin','recruiter','hiring_manager']
  ) then raise exception 'Insufficient organisation permissions'; end if;

  if char_length(trim(coalesce(p_title,''))) not between 2 and 160 then
    raise exception 'Job title must be 2–160 characters';
  end if;
  if p_job_family not in ('technology','business') then
    raise exception 'Job family must be technology or business';
  end if;
  if char_length(trim(coalesce(p_description,''))) not between 40 and 30000 then
    raise exception 'Job description must be 40–30,000 characters';
  end if;
  if p_seniority not in ('intern','entry','junior','mid','senior','lead','executive') then
    raise exception 'Unsupported seniority level';
  end if;
  if p_employment_type not in ('full_time','part_time','contract','internship','temporary') then
    raise exception 'Unsupported employment type';
  end if;
  if p_time_budget_seconds not between 300 and 10800 then
    raise exception 'Interview time budget must be 5–180 minutes';
  end if;
  if jsonb_typeof(p_competencies) <> 'array'
     or jsonb_array_length(p_competencies) < 1
     or jsonb_array_length(p_competencies) > 25 then
    raise exception 'Blueprint must contain 1–25 competencies';
  end if;

  select * into v_job
  from public.cnc_job_requisitions
  where id=p_job_id and organization_id=p_organization_id
  for update;
  if v_job.id is null then raise exception 'Job requisition not found'; end if;

  select id into v_previous_blueprint_id
  from public.cnc_job_blueprints
  where job_id=p_job_id
  order by version desc
  limit 1;

  select coalesce(max(version),0)+1 into v_version
  from public.cnc_job_blueprints
  where job_id=p_job_id;

  update public.cnc_job_requisitions
  set title=trim(p_title),
      job_family=p_job_family,
      description=trim(p_description),
      seniority=p_seniority,
      employment_type=p_employment_type,
      location=nullif(trim(coalesce(p_location,'')),''),
      status='draft',
      updated_at=now()
  where id=p_job_id;

  insert into public.cnc_job_blueprints(
    job_id,version,status,source,role_context,time_budget_seconds,created_by
  ) values (
    p_job_id,v_version,'draft','human_authored',
    jsonb_build_object('approval_required',true,'revision_of',v_previous_blueprint_id),
    p_time_budget_seconds,auth.uid()
  ) returning id into v_blueprint_id;

  for v_competency in select value from jsonb_array_elements(p_competencies)
  loop
    select id,job_family into v_competency_id,v_competency_family
    from public.cnc_competency_definitions
    where code=v_competency->>'code' and active=true;

    if v_competency_id is null then
      raise exception 'Unknown or inactive competency: %',v_competency->>'code';
    end if;
    if v_competency_family not in (p_job_family,'cross_functional') then
      raise exception 'Competency % is not compatible with job family %',
        v_competency->>'code',p_job_family;
    end if;

    insert into public.cnc_blueprint_competencies(
      blueprint_id,competency_id,importance,minimum_level,weight,
      assessment_methods,evidence_criteria,question_seeds,sort_order
    ) values (
      v_blueprint_id,v_competency_id,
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

  select competency_id into v_sim_competency_id
  from public.cnc_blueprint_competencies
  where blueprint_id=v_blueprint_id
  order by sort_order
  limit 1;

  select * into v_sim
  from public.cnc_work_simulations
  where blueprint_id=v_previous_blueprint_id and active=true
  order by created_at desc
  limit 1;

  if v_sim.id is not null then
    if exists (
      select 1 from public.cnc_blueprint_competencies
      where blueprint_id=v_blueprint_id and competency_id=v_sim.competency_id
    ) then
      v_sim_competency_id := v_sim.competency_id;
    end if;

    insert into public.cnc_work_simulations(
      job_id,blueprint_id,competency_id,task_key,title,work_type,instructions,
      scenario,expected_deliverables,ai_policy,duration_seconds,active,created_by
    ) values (
      p_job_id,v_blueprint_id,v_sim_competency_id,v_sim.task_key,v_sim.title,v_sim.work_type,
      v_sim.instructions,v_sim.scenario,v_sim.expected_deliverables,v_sim.ai_policy,
      v_sim.duration_seconds,true,auth.uid()
    );
  end if;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    p_organization_id,auth.uid(),'job.revised','job_requisition',p_job_id,
    jsonb_build_object('blueprint_id',v_blueprint_id,'version',v_version,'previous_blueprint_id',v_previous_blueprint_id)
  );

  return jsonb_build_object(
    'job_id',p_job_id,
    'blueprint_id',v_blueprint_id,
    'version',v_version,
    'status','draft'
  );
end;
$$;

create or replace function public.cnc_publish_job(p_organization_id uuid,p_job_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_blueprint_id uuid;
  v_version integer;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if not private.cnc_has_org_role(
    p_organization_id,array['owner','admin','recruiter','hiring_manager']
  ) then raise exception 'Insufficient organisation permissions'; end if;

  if not exists (
    select 1 from public.cnc_job_requisitions
    where id=p_job_id and organization_id=p_organization_id
  ) then raise exception 'Job requisition not found'; end if;

  select id,version into v_blueprint_id,v_version
  from public.cnc_job_blueprints
  where job_id=p_job_id
  order by version desc limit 1;

  if v_blueprint_id is null then raise exception 'Create an assessment blueprint before publishing'; end if;
  if not exists (
    select 1 from public.cnc_job_blueprints
    where id=v_blueprint_id and status='approved'
  ) then raise exception 'The latest assessment blueprint must be approved before publishing'; end if;

  update public.cnc_job_requisitions
  set status='open',updated_at=now()
  where id=p_job_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    p_organization_id,auth.uid(),'job.published','job_requisition',p_job_id,
    jsonb_build_object('blueprint_id',v_blueprint_id,'version',v_version)
  );

  return jsonb_build_object('job_id',p_job_id,'status','open','blueprint_version',v_version);
end;
$$;

create or replace function public.cnc_set_job_status(
  p_organization_id uuid,p_job_id uuid,p_status text
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if not private.cnc_has_org_role(
    p_organization_id,array['owner','admin','recruiter','hiring_manager']
  ) then raise exception 'Insufficient organisation permissions'; end if;
  if p_status not in ('on_hold','closed','archived') then
    raise exception 'Unsupported job status change';
  end if;
  update public.cnc_job_requisitions
  set status=p_status,updated_at=now()
  where id=p_job_id and organization_id=p_organization_id;
  if not found then raise exception 'Job requisition not found'; end if;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    p_organization_id,auth.uid(),'job.status_changed','job_requisition',p_job_id,
    jsonb_build_object('status',p_status)
  );

  return jsonb_build_object('job_id',p_job_id,'status',p_status);
end;
$$;

create or replace function public.cnc_apply_to_job(p_job_id uuid,p_cover_note text default '')
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_job public.cnc_job_requisitions%rowtype;
  v_candidate_email text;
  v_application_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if char_length(coalesce(p_cover_note,'')) > 3000 then
    raise exception 'Application note must be 3,000 characters or fewer';
  end if;

  select * into v_job
  from public.cnc_job_requisitions
  where id=p_job_id and status='open';
  if v_job.id is null then raise exception 'This job is no longer accepting applications'; end if;

  if not exists (
    select 1 from public.cnc_job_blueprints b
    where b.job_id=v_job.id and b.status='approved'
      and b.version=(select max(b2.version) from public.cnc_job_blueprints b2 where b2.job_id=v_job.id)
  ) then raise exception 'This job does not have a published assessment blueprint'; end if;

  select lower(email) into v_candidate_email
  from auth.users where id=auth.uid();
  if v_candidate_email is null then raise exception 'A verified account email is required'; end if;

  insert into public.cnc_job_applications(
    organization_id,job_id,candidate_user_id,candidate_email,cover_note
  ) values (
    v_job.organization_id,v_job.id,auth.uid(),v_candidate_email,trim(coalesce(p_cover_note,''))
  )
  on conflict(job_id,candidate_user_id) do nothing
  returning id into v_application_id;

  if v_application_id is null then
    raise exception 'You have already applied for this job';
  end if;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    v_job.organization_id,auth.uid(),'job.application_submitted','job_application',v_application_id,
    jsonb_build_object('job_id',v_job.id)
  );

  return jsonb_build_object('application_id',v_application_id,'status','submitted');
end;
$$;

create or replace function public.cnc_withdraw_job_application(p_application_id uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_org_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  update public.cnc_job_applications
  set status='withdrawn',updated_at=now()
  where id=p_application_id and candidate_user_id=auth.uid()
    and status in ('submitted','under_review');
  if not found then raise exception 'Application cannot be withdrawn'; end if;

  select organization_id into v_org_id
  from public.cnc_job_applications where id=p_application_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id
  ) values (
    v_org_id,auth.uid(),'job.application_withdrawn','job_application',p_application_id
  );
  return jsonb_build_object('application_id',p_application_id,'status','withdrawn');
end;
$$;

create or replace function public.cnc_update_application_status(
  p_application_id uuid,p_status text,p_company_note text default null
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_application public.cnc_job_applications%rowtype;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if p_status not in ('under_review','shortlisted','invited','rejected') then
    raise exception 'Unsupported application status';
  end if;
  if char_length(coalesce(p_company_note,'')) > 2000 then
    raise exception 'Company note must be 2,000 characters or fewer';
  end if;

  select * into v_application
  from public.cnc_job_applications
  where id=p_application_id
  for update;
  if v_application.id is null then raise exception 'Application not found'; end if;
  if not private.cnc_has_org_role(
    v_application.organization_id,array['owner','admin','recruiter','hiring_manager']
  ) then raise exception 'Insufficient organisation permissions'; end if;
  if v_application.status in ('withdrawn','rejected') then
    raise exception 'This application is already closed';
  end if;

  update public.cnc_job_applications
  set status=p_status,
      company_note=nullif(trim(coalesce(p_company_note,'')),''),
      reviewed_by=auth.uid(),
      reviewed_at=now(),
      updated_at=now()
  where id=p_application_id;

  insert into public.cnc_audit_events(
    organization_id,actor_user_id,action,resource_type,resource_id,metadata
  ) values (
    v_application.organization_id,auth.uid(),'job.application_status_changed','job_application',p_application_id,
    jsonb_build_object('status',p_status)
  );

  return jsonb_build_object('application_id',p_application_id,'status',p_status);
end;
$$;

revoke all on function public.cnc_update_job_with_blueprint(uuid,uuid,text,text,text,text,text,text,integer,jsonb) from public,anon,authenticated;
revoke all on function public.cnc_publish_job(uuid,uuid) from public,anon,authenticated;
revoke all on function public.cnc_set_job_status(uuid,uuid,text) from public,anon,authenticated;
revoke all on function public.cnc_apply_to_job(uuid,text) from public,anon,authenticated;
revoke all on function public.cnc_withdraw_job_application(uuid) from public,anon,authenticated;
revoke all on function public.cnc_update_application_status(uuid,text,text) from public,anon,authenticated;

grant execute on function public.cnc_update_job_with_blueprint(uuid,uuid,text,text,text,text,text,text,integer,jsonb) to authenticated;
grant execute on function public.cnc_publish_job(uuid,uuid) to authenticated;
grant execute on function public.cnc_set_job_status(uuid,uuid,text) to authenticated;
grant execute on function public.cnc_apply_to_job(uuid,text) to authenticated;
grant execute on function public.cnc_withdraw_job_application(uuid) to authenticated;
grant execute on function public.cnc_update_application_status(uuid,text,text) to authenticated;
