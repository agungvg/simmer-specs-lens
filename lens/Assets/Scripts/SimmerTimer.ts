// SimmerTimer.ts — Lens Studio (TypeScript) timer core for one pot.
// STATUS: source authored on Linux; NOT yet compiled/run in Lens Studio
// (Lens Studio is Windows 11 / macOS 12+ only). CLAD must verify API names
// against the installed Lens Studio 5.25 in the preview before submission.
// Pure state machine mirrors src/logic.mjs, which is unit-tested (npm test).

export type TimerState = "idle" | "running" | "paused" | "done";

export class SimmerTimer {
  state: TimerState = "idle";
  elapsedSec = 0;
  constructor(public readonly id: string, public readonly totalSec: number) {
    if (!(totalSec > 0)) throw new Error("totalSec must be > 0");
  }
  /** The single gesture of the whole Lens: pinch the pot's ring. */
  pinch(): TimerState {
    if (this.state === "idle") this.state = "running";
    else if (this.state === "running") this.state = "paused";
    else if (this.state === "paused") this.state = "running";
    else { this.elapsedSec = 0; this.state = "idle"; }
    return this.state;
  }
  tick(dtSec: number): TimerState {
    if (this.state !== "running") return this.state;
    this.elapsedSec = Math.min(this.totalSec, this.elapsedSec + Math.max(0, dtSec));
    if (this.elapsedSec >= this.totalSec) this.state = "done";
    return this.state;
  }
  get progress(): number { return Math.min(1, this.elapsedSec / this.totalSec); }
  get remainingSec(): number { return Math.max(0, Math.ceil(this.totalSec - this.elapsedSec)); }
  get steamLevel(): number {
    if (this.state === "idle") return 0.15;
    if (this.state === "paused") return 0.35;
    if (this.state === "done") return 1;
    return 0.35 + 0.55 * this.progress;
  }
}

export const POT_PRESETS = [
  { id: "rice", label: "Rice", minutes: 18, tip: "Rest 10 min. Do not lift the lid." },
  { id: "egg",  label: "Egg",  minutes: 7,  tip: "Ice bath 60 seconds." },
  { id: "tea",  label: "Tea",  minutes: 3,  tip: "Pour now." },
] as const;
