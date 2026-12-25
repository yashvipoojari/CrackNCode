const express = require("express");
const crypto = require("crypto");
const requireSupabaseUser = require("../middleware/requireSupabaseUser");
const { createSupabaseRestClient } = require("../infra/supabase-rest");
const { analyseJobDescription, validateBlueprint } = require("../domain/job-blueprint");

const router = express.Router();
router.use(requireSupabaseUser);

function slugify(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function clientFor(req) {
  return createSupabaseRestClient(req.supabaseAccessToken);
}

async function requireOrgRole(req, roles) {
  const client = clientFor(req);
  const rows = await client.select("cnc_organization_members", {
    select: "role",
    organization_id: "eq." + req.params.organizationId,
    user_id: "eq." + req.supabaseUser.id,
    limit: "1"
  });
  const role = rows && rows[0] ? rows[0].role : null;
  if (!role || !roles.includes(role)) {
    const error = new Error("You do not have permission to manage this organisation.");
    error.status = 403;
    throw error;
  }
  return client;
}

router.get("/me", (req, res) => {
  res.json({
    user: {
      id: req.supabaseUser.id,
      email: req.supabaseUser.email || null,
      createdAt: req.supabaseUser.created_at || null
    }
  });
});

router.get("/competencies", async (req, res, next) => {
  try {
    const rows = await clientFor(req).select("cnc_competency_definitions", {
      select: "id,code,name,job_family,description",
      active: "eq.true",
      order: "job_family.asc,name.asc"
    });
    res.json({ competencies: rows || [] });
  } catch (error) { next(error); }
});

router.get("/organizations", async (req, res, next) => {
  try {
    const client = clientFor(req);
    const memberships = await client.select("cnc_organization_members", {
      select: "organization_id,role",
      user_id: "eq." + req.supabaseUser.id
    });
    const organizations = await Promise.all((memberships || []).map(async membership => {
      const rows = await client.select("cnc_organizations", {
        select: "id,name,slug,created_at",
        id: "eq." + membership.organization_id,
        limit: "1"
      });
      return rows && rows[0] ? { ...rows[0], role: membership.role } : null;
    }));
    res.json({ organizations: organizations.filter(Boolean) });
  } catch (error) { next(error); }
});

router.post("/organizations", async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: "Organisation name must be 2–120 characters." });
    }
    const baseSlug = slugify(name);
    if (baseSlug.length < 3) return res.status(400).json({ error: "Please use a more descriptive organisation name." });
    const slug = baseSlug + "-" + crypto.randomBytes(3).toString("hex");

    const id = await clientFor(req).rpc("cnc_create_organization", {
      p_name: name,
      p_slug: slug
    });
    res.status(201).json({ organization: { id, name, slug, role: "owner" } });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/blueprints/analyze", async (req, res, next) => {
  try {
    await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const blueprint = analyseJobDescription({
      title: req.body?.title,
      description: req.body?.description,
      jobFamily: req.body?.jobFamily,
      seniority: req.body?.seniority || "entry"
    });
    res.json({ blueprint });
  } catch (error) { next(error); }
});

router.get("/organizations/:organizationId/jobs", async (req, res, next) => {
  try {
    await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager","reviewer","auditor"]);
    const jobs = await clientFor(req).select("cnc_job_requisitions", {
      select: "id,title,job_family,seniority,status,created_at,updated_at,blueprints:cnc_job_blueprints(id,version,status,time_budget_seconds,created_at)",
      organization_id: "eq." + req.params.organizationId,
      order: "created_at.desc"
    });
    res.json({ jobs: jobs || [] });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/jobs", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const title = String(req.body?.title || "").trim();
    const description = String(req.body?.description || "").trim();
    const jobFamily = req.body?.jobFamily;
    const seniority = req.body?.seniority || "entry";
    const timeBudgetSeconds = Number(req.body?.timeBudgetSeconds || 2700);

    if (title.length < 2 || title.length > 160) return res.status(400).json({ error: "Job title must be 2–160 characters." });
    if (description.length < 40 || description.length > 30000) return res.status(400).json({ error: "Job description must be 40–30,000 characters." });
    if (!["technology","business"].includes(jobFamily)) return res.status(400).json({ error: "Job family must be technology or business." });
    if (!Number.isInteger(timeBudgetSeconds) || timeBudgetSeconds < 300 || timeBudgetSeconds > 10800) return res.status(400).json({ error: "Interview time budget must be 5–180 minutes." });

    const competencies = validateBlueprint({ competencies: req.body?.competencies });
    const result = await client.rpc("cnc_create_job_with_blueprint", {
      p_organization_id: req.params.organizationId,
      p_title: title,
      p_job_family: jobFamily,
      p_description: description,
      p_seniority: seniority,
      p_time_budget_seconds: timeBudgetSeconds,
      p_competencies: competencies
    });
    res.status(201).json({ result });
  } catch (error) { next(error); }
});

router.post("/blueprints/:blueprintId/approve", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_approve_blueprint", {
      p_blueprint_id: req.params.blueprintId
    });
    res.json({ result });
  } catch (error) { next(error); }
});

router.use((error, req, res, next) => {
  const status = Number(error.status) || 500;
  if (status >= 500) console.error("[api/v2]", error.message);
  res.status(status).json({
    error: status >= 500 && status === 500 ? "The enterprise service could not complete this request." : error.message,
    code: error.code || null
  });
});

module.exports = router;
