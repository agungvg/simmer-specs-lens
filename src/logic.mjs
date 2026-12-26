// Simmer core logic — pure, framework-free. Mirrored in lens/Assets/Scripts/SimmerTimer.ts
export const POTS = [
  { id: "rice", label: "Rice", emoji: "🍚", minutes: 18, color: "#ffb454", tip: "Rest 10 min after the ring closes. Do not lift the lid." },
  { id: "egg", label: "Egg", emoji: "🥚", minutes: 7, color: "#7ee0c3", tip: "Ice bath for 60 seconds. Shells slip right off." },
  { id: "tea", label: "Tea", emoji: "🍵", minutes: 3, color: "#ff8fa3", tip: "Pour now — bitter after 4 minutes." },
];

export function createTimer(pot) {
  if (!pot || !(pot.minutes > 0)) throw new Error("pot.minutes must be > 0");
  return { id: pot.id, totalSec: pot.minutes * 60, elapsedSec: 0, state: "idle" };
}
export function pinch(timer) {
  // One gesture, three meanings — the whole Lens interaction model.
  if (timer.state === "idle") timer.state = "running";
  else if (timer.state === "running") timer.state = "paused";
  else if (timer.state === "paused") timer.state = "running";
  else if (timer.state === "done") { timer.elapsedSec = 0; timer.state = "idle"; }
  return timer.state;
}
export function tick(timer, dtSec, speed = 1) {
  if (!(dtSec >= 0) || !(speed > 0)) throw new Error("dtSec>=0 and speed>0 required");
  if (timer.state !== "running") return timer.state;
  timer.elapsedSec = Math.min(timer.totalSec, timer.elapsedSec + dtSec * speed);
  if (timer.elapsedSec >= timer.totalSec) timer.state = "done";
  return timer.state;
}
export const progress = (t) => Math.min(1, Math.max(0, t.elapsedSec / t.totalSec));
export const remainingSec = (t) => Math.max(0, Math.ceil(t.totalSec - t.elapsedSec));
export function formatClock(sec) {
  sec = Math.max(0, Math.round(sec));
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}
export function ringDegrees(t) { return Math.round(progress(t) * 3600) / 10; }
export function sessionSummary(timers) {
  const done = timers.filter((t) => t.state === "done").length;
  return { done, total: timers.length, allDone: done === timers.length && timers.length > 0 };
}
export function steamLevel(t) {
  // 0..1 visual intensity: idle wisp, running build, done burst handled by UI.
  if (t.state === "idle") return 0.15;
  if (t.state === "paused") return 0.35;
  if (t.state === "done") return 1;
  return 0.35 + 0.55 * progress(t);
}
