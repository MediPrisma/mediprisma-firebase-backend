// Hospital site codes are checked by format only. The list of sites lives in
// mediprisma-app; this backend takes any well-formed code, so a new branch
// needs no change here (plan: MediPrisma/planning
// plans/2026-12-13-branch-sites.md, 院區登錄). A guard test fails on
// site-code literals in functions/src.
export const SITE_CODE_PATTERN = /^[a-z][a-z0-9-]{1,31}$/;

export const isSiteCode = (value: unknown): value is string =>
  typeof value === "string" && SITE_CODE_PATTERN.test(value);
