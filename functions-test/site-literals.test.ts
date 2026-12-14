// Guard: hospital site codes live only in functions/src/config/sites.ts, so a
// new branch is one list entry. Plan: MediPrisma/planning
// plans/2026-12-13-branch-sites.md (院區登錄).
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join, relative} from "node:path";
import {HOSPITAL_SITE_CODES} from "../functions/src/config/sites";

const SRC = join(__dirname, "..", "functions", "src");
const SITES_FILE = join("config", "sites.ts");

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sourceFiles(path) :
      /\.(ts|js|mjs)$/.test(name) ? [path] : [];
  });

describe("hospital site codes", () => {
  it("are not written as literals outside config/sites.ts", () => {
    const quoted = new RegExp(
      `(["'\`])(${HOSPITAL_SITE_CODES.join("|")})\\1`,
    );
    const offenders = sourceFiles(SRC)
      .filter((path) => relative(SRC, path) !== SITES_FILE)
      .flatMap((path) => readFileSync(path, "utf8").split("\n")
        .map((line, i) => quoted.test(line) ?
          `${relative(SRC, path)}:${i + 1}` : ""))
      .filter(Boolean);
    if (offenders.length > 0) {
      throw new Error(
        `院區代碼寫死在 ${offenders.join(", ")}：改讀院區清單 ` +
        "functions/src/config/sites.ts（HOSPITAL_SITES / HOSPITAL_SITE_CODES）。",
      );
    }
  });
});
