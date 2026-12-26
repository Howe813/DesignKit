import assert from "node:assert/strict";
import { reviewAction as reduce } from "../dist/index.js";
const base = {
  action: "写入",
  summary: "5 行",
  target: "a.csv",
  phase: "pending",
  revision: 1,
};
const approve = { type: "approve", revision: 1 },
  reject = { type: "reject", revision: 1 },
  complete = { type: "complete", revision: 1 };
assert.equal(reduce(base, complete), base);
assert.equal(reduce({ ...base, target: " " }, approve).phase, "pending");
const denied = reduce(base, reject);
assert.equal(reduce(denied, approve), denied);
assert.equal(reduce(denied, complete), denied);
const accepted = reduce(base, approve);
assert.equal(accepted.phase, "approved");
for (const delta of [
  { target: "b.csv" },
  { action: "删除" },
  { summary: "6 行" },
]) {
  const edit = reduce(accepted, { type: "edit", target: "a.csv", ...delta });
  assert.equal(edit.phase, "invalidated");
  assert.equal(reduce(edit, complete), edit);
  const restored = reduce(edit, {
    type: "edit",
    target: base.target,
    action: base.action,
    summary: base.summary,
  });
  assert.equal(restored.revision, 3);
  for (const event of [
    approve,
    reject,
    complete,
    { type: "complete", revision: 3 },
  ])
    assert.equal(reduce(restored, event), restored);
  const renewed = reduce(restored, { type: "approve", revision: 3 });
  const end = reduce(renewed, { type: "complete", revision: 3 });
  assert.equal(end.phase, "completed");
  assert.equal(reduce(end, { type: "complete", revision: 3 }), end);
  const restart = reduce(end, { type: "restart", revision: 3 });
  assert.equal(restart.phase, "pending");
  assert.equal(reduce(restart, { type: "approve", revision: 3 }), restart);
}
console.log(
  "PASS blank, denied, stale version, target/action/summary edits, ABA, duplicate completion, restart",
);
