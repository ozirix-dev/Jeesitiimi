import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// main has branch protection with `enforce_admins: true` and a required status
// check named exactly "Jeesitiimi verification". If the workflow job is renamed,
// GitHub never reports that context and nothing can be pushed to main again,
// including the fix. This guard fails first, in a pull request, where it is
// still cheap to correct.

const workflow = readFileSync(".github/workflows/verify.yml", "utf8");
const REQUIRED_CONTEXT = "Jeesitiimi verification";

function jobNames(source: string) {
  // Job names are two-space indented `name:` keys under `jobs:`.
  const lines = source.split(/\r?\n/);
  const jobsAt = lines.findIndex((line) => line.trimEnd() === "jobs:");
  assert.notEqual(jobsAt, -1, "verify.yml must define jobs:");
  return lines
    .slice(jobsAt + 1)
    .filter((line) => /^ {4}name: /.test(line))
    .map((line) => line.replace(/^ {4}name: /, "").trim());
}

test("the required status check matches a real workflow job name", () => {
  const names = jobNames(workflow);
  assert.ok(names.length > 0, "expected at least one named job");
  assert.ok(
    names.includes(REQUIRED_CONTEXT),
    'branch protection requires "' +
      REQUIRED_CONTEXT +
      '"; verify.yml job names are: ' +
      names.join(", ") +
      ". Renaming a job without updating branch protection locks main.",
  );
});

test("the required status check is a single-line scalar", () => {
  const line = workflow.split(/\r?\n/).find((row) => row.trim() === "name: " + REQUIRED_CONTEXT);
  assert.ok(line, "the required context must appear as its own name: line");
  assert.ok(!/^\s*name:\s*[>|]/.test(line), "a block scalar would change the reported check name");
});

test("there is a manual re-run path when a push run fails", () => {
  // workflow_dispatch is the owner's documented way to re-run without a push.
  assert.match(workflow, /^\s{2}workflow_dispatch:/m, "verify.yml must keep workflow_dispatch");
});
