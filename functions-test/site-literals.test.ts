// Guard: the backend checks site codes by format only (functions/src/config/
// sites.ts); the list of sites lives in mediprisma-app. Plan: MediPrisma/
// planning plans/2026-12-13-branch-sites.md (院區登錄).
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join, relative} from "node:path";

const SRC = join(__dirname, "..", "functions", "src");
// Known codes, only to catch a literal comparison creeping back in.
const KNOWN_SITE_CODES = ["vghtpe", "savh", "ysvh"];

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sourceFiles(path) :
      /\.(ts|js|mjs)$/.test(name) ? [path] : [];
  });

describe("hospital site codes", () => {
  it("are not written as literals in functions/src", () => {
    const quoted = new RegExp(`(["'\`])(${KNOWN_SITE_CODES.join("|")})\\1`);
    const offenders = sourceFiles(SRC)
      .flatMap((path) => readFileSync(path, "utf8").split("\n")
        .map((line, i) => quoted.test(line) ?
          `${relative(SRC, path)}:${i + 1}` : ""))
      .filter(Boolean);
    if (offenders.length > 0) {
      throw new Error(
        `院區代碼寫死在 ${offenders.join(", ")}：後端只檢查格式，` +
        "改用 functions/src/config/sites.ts 的 isSiteCode；院區清單只放在 mediprisma-app。",
      );
    }
  });
});
