import { test } from "node:test";
import assert from "node:assert/strict";
import { POTS, createTimer, pinch, tick, progress, remainingSec, formatClock, ringDegrees, sessionSummary, steamLevel } from "../src/logic.mjs";

test("catalog: 3 pots, positive minutes, unique ids", () => {
  assert.equal(POTS.length, 3);
  assert.equal(new Set(POTS.map(p => p.id)).size, 3);
  for (const p of POTS) assert.ok(p.minutes > 0 && p.tip.length > 10);
});
test("pinch cycles idle->running->paused->running, done->idle reset", () => {
  const t = createTimer(POTS[2]);
  assert.equal(pinch(t), "running"); assert.equal(pinch(t), "paused");
  assert.equal(pinch(t), "running"); tick(t, 9999); assert.equal(t.state, "done");
  assert.equal(pinch(t), "idle"); assert.equal(t.elapsedSec, 0);
});
test("tick only advances while running, clamps at total, speed multiplies", () => {
  const t = createTimer(POTS[1]); // 7 min = 420s
  tick(t, 60); assert.equal(t.elapsedSec, 0);
  pinch(t); tick(t, 1, 60); assert.equal(t.elapsedSec, 60);
  tick(t, 10000, 60); assert.equal(t.elapsedSec, 420); assert.equal(t.state, "done");
});
test("progress / remaining / ring / clock formatting", () => {
  const t = createTimer(POTS[0]); pinch(t); tick(t, 540);
  assert.equal(progress(t), 0.5); assert.equal(ringDegrees(t), 180);
  assert.equal(remainingSec(t), 540); assert.equal(formatClock(540), "09:00");
  assert.equal(formatClock(0), "00:00"); assert.equal(formatClock(65), "01:05");
});
test("invalid inputs throw", () => {
  assert.throws(() => createTimer({ minutes: 0 }));
  const t = createTimer(POTS[0]); assert.throws(() => tick(t, -1)); assert.throws(() => tick(t, 1, 0));
});
test("session summary + steam monotonic while running", () => {
  const ts = POTS.map(createTimer);
  assert.deepEqual(sessionSummary(ts), { done: 0, total: 3, allDone: false });
  ts.forEach(t => { pinch(t); tick(t, 99999); });
  assert.equal(sessionSummary(ts).allDone, true);
  const t = createTimer(POTS[0]); const a = steamLevel(t); pinch(t); tick(t, 900);
  assert.ok(steamLevel(t) > a); tick(t, 99999); assert.equal(steamLevel(t), 1);
});
