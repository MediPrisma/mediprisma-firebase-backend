// The hospital sites MediPrisma serves. To add a branch, add one entry here;
// validation derives from this list. Each repo keeps its own copy (plan:
// MediPrisma/planning plans/2026-12-13-branch-sites.md); there is no
// cross-repo sync. A guard test fails on site-code literals anywhere else.
export const HOSPITAL_SITES = [
  {code: "vghtpe", name: "臺北榮民總醫院"},
  {code: "savh", name: "臺北榮民總醫院蘇澳分院"},
  {code: "ysvh", name: "臺北榮民總醫院員山分院"},
] as const;

export type HospitalSiteCode = typeof HOSPITAL_SITES[number]["code"];

export const HOSPITAL_SITE_CODES: readonly HospitalSiteCode[] =
  HOSPITAL_SITES.map((site) => site.code);
