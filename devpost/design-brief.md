# Design brief DRAFT — Simmer (input for plan-lens, NOT skill-pack output)

⚠️ Honesty label: this draft was authored before the official flow. The
submitted repo must contain the `devpost/design-brief.md` written by the
Devpost Learn skill pack (`plan-lens`) inside the Lens Studio project
folder on Windows/Mac. Feed this draft into that interview as the idea.

## Idea
Hands-free cooking timers for SPECS: a ring anchored above each real pot;
pinch to start/pause/resume/reset; arc + mm:ss; done = solid ring, chime,
one 8-word tip, then silence.

## AR design check (against official guidance)
- Shares your view: rings reference your actual stove/pots. ✔
- Draws in the world: world-anchored, 14 cm, at the pot — not head-locked,
  not a floating website. ✔
- Body free: hands keep cooking, eyes stay up; one gesture total. ✔
- One focal point per pot; text budget mm:ss + ≤8-word tip (judging notes
  from Rounds 1–2: too much text / simulated room were the common flaws).
- Preview-feasible: simulated hand + pinch, primitives + particles + audio;
  no camera ML, no network, no glasses required. ✔

## Experience beats
1. Look at stove: three dim rings (Rice 18:00, Egg 07:00, Tea 03:00).
2. Pinch a ring: arc lights, steam builds with progress.
3. Turn to sink, come back: rings still on their pots.
4. Done: solid ring + chime + tip; pinch resets.

## Scope cuts (deliberate)
No recipe panel, no voice, no phone sync, no accounts. Presets only.
