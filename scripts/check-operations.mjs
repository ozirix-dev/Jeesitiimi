import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

// These are reviewed source fixtures, never commands extracted from lesson prose.
function source(name) {
  return readFileSync("content/exercises/" + name + ".txt", "utf8").replaceAll("\r\n", "\n");
}
function run(command, args, input, status = 0) {
  const result = spawnSync(command, args, { input, encoding: "utf8", timeout: 15000 });
  if (result.error) throw result.error;
  const output = result.stdout + result.stderr;
  assert.equal(result.status, status, output);
  return output;
}
function release(code, status = 0) {
  return run(process.execPath, ["--input-type=module", "-"], code, status);
}
const initial = source("pipeline.mjs");
const model = source("model-pipeline.mjs");
assert.equal(initial.slice(initial.indexOf("const cases")), model.slice(model.indexOf("const cases")));
assert.equal(release(initial, 1).match(/ ERROR/g)?.length, 11);
assert.equal(release(model).match(/ OK/g)?.length, 12);
const change = { candidate: "r9", built: "r9", preview: "r9", live: "r8" };
const cases = [
  ["old permission", change, "BLOCK approval"],
  ["new fallback", { ...change, approved: "r9", after: "failed" }, "ROLLBACK r8"],
];
const extended = model.replace(
  "const cases = [",
  "const cases = [" + cases.map((x) => JSON.stringify(x)).join(",") + ",",
);
assert.equal(release(extended).match(/ OK/g)?.length, 14);
assert.match(
  release(extended.replace('"ROLLBACK " + x.live', '"ROLLBACK r6"'), 1),
  /new fallback ROLLBACK r6 ERROR/,
);
console.log("Release decisions: starter failed as expected, 12 base + 2 new cases, fixed fallback detected");

const python = (code, args = [], status = 0) => run("python", ["-I", "-", ...args], code, status);
const broken = source("restore.py");
const repaired = source("model-restore.py");
assert.equal(
  broken.slice(broken.indexOf("class Recovery")),
  repaired.slice(repaired.indexOf("class Recovery")),
);
assert.match(python(broken, ["--test"], 1), /failures=3/);
assert.match(python(repaired, ["--test"]), /Ran 5 tests[\s\S]*OK/);
assert.match(python(repaired), /restored \['A', 'B', 'C', 'D'\]/);
assert.match(python(repaired.replace('(32, "D"), ', ""), [], 1), /STOP final/);
console.log("Recovery: 3 starter failures, 5 model passes, incomplete journal stopped");

// Compose config only. No engine, container, registry or host binding is used.
function config(yaml) {
  return JSON.parse(
    run("docker", ["compose", "-p", "jtstation7", "-f", "-", "config", "--format", "json"], yaml),
  ).services.web;
}
const before = config(source("service.yaml"));
const fixed = source("model-service.yaml");
const after = config(fixed);
const changed = config(fixed.replace(":18080:", ":18081:"));
assert.equal(before.user, "0:0");
assert.equal(before.ports[0].target, 8000);
assert.equal(after.user, "65534:65534");
assert.equal(after.read_only, true);
assert.equal(after.ports[0].host_ip, "127.0.0.1");
assert.equal(after.ports[0].published, "18080");
assert.equal(after.ports[0].target, 8080);
assert.equal(changed.ports[0].published, "18081");
changed.ports[0].published = "18080";
assert.deepEqual(changed, after);
assert.deepEqual(before.command, after.command);
assert.match(after.command.at(-1), /HTTPServer\(\("0\.0\.0\.0", 8080\)/);
// Run only the setup before filesystem access. Verify a successful shutdown
// request without signalling the test runner or opening any network ports.
const setup = after.command.at(-1).split("root = Path(");
assert.equal(setup.length, 2);
python(
  setup[0] +
    `
handler = signal.getsignal(signal.SIGTERM)
assert callable(handler)
try:
    handler(signal.SIGTERM, None)
except SystemExit as result:
    assert result.code == 0
else:
    raise AssertionError("SIGTERM did not end the service")
`,
);
for (const [service, status] of [
  [before, 1],
  [after, 0],
]) {
  const probe = service.healthcheck.test.at(-1);
  assert.match(probe, /127\.0\.0\.1:8080\/ready\.txt/);
  python(
    "import io, urllib.request\nurllib.request.urlopen = lambda *a, **k: io.BytesIO(b'ok')\n" + probe,
    [],
    status,
  );
}
console.log(
  "Compose: 3 configurations, shutdown handler and probe responses checked without running a container",
);
