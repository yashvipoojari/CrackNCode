-- Let employees continue reading a role they have applied to even if it closes.
drop policy if exists cnc_jobs_application_read on public.cnc_job_requisitions;
create policy cnc_jobs_application_read on public.cnc_job_requisitions
for select to authenticated
using (
  exists (
    select 1
    from public.cnc_job_applications a
    where a.job_id = cnc_job_requisitions.id
      and a.candidate_user_id = (select auth.uid())
  )
);
