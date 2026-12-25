-- Allow signed-in employees to discover only open jobs whose latest
-- assessment blueprint has been approved. The helper runs as its owner so
-- blueprint internals and question seeds are not exposed to candidates.
create or replace function private.cnc_job_is_published(p_job_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.cnc_job_requisitions j
    where j.id=p_job_id
      and j.status='open'
      and exists (
        select 1
        from public.cnc_job_blueprints b
        where b.job_id=j.id
          and b.status='approved'
          and b.version=(
            select max(b2.version)
            from public.cnc_job_blueprints b2
            where b2.job_id=j.id
          )
      )
  );
$$;

revoke all on function private.cnc_job_is_published(uuid) from public,anon;
grant execute on function private.cnc_job_is_published(uuid) to authenticated;

drop policy if exists cnc_jobs_published_read on public.cnc_job_requisitions;
create policy cnc_jobs_published_read on public.cnc_job_requisitions
for select to authenticated
using (private.cnc_job_is_published(id));
