# Simmer — timers that live on your pots

![Simmer logo](assets/logo.png)

**Pinch a pot. The ring watches the clock.** A hands-free AR cooking Lens
for Snap SPECS: a timer ring anchored above each real pot on your stove.
One pinch starts, pauses, resumes, resets. No phone, no menus, almost no
text — an arc and mm:ss, readable across the kitchen.

Built for **Learn AR with SPECS Round 3** (Devpost × Snap): $2,500 pool
($1,250 / $750 / $500), deadline **25 Jan 2027, 17:00 ET**, no glasses
needed — everything runs in the Lens Studio preview.
Official: https://learn-specs.devpost.com/

**▶ Playable web preview:** https://agungvg.github.io/simmer-specs-lens/
(tap a ring = the pinch; demo runs 60×)

![Share card](assets/share-card.png)

## ⚠️ Honest status / gaps (do not skip)
- Lens Studio 5.25 runs **only on Windows 11 / macOS 12+** (official
  Resources page). This package was authored on a **Linux VM**, where Lens
  Studio cannot run. The Lens has **not yet been compiled, previewed, or
  recorded in Lens Studio**. No screenshot or video here claims otherwise;
  `video/simmer-preview.mp4` is the web preview, labeled as such.
- Eligibility requires: planned with the Devpost Learn skill pack
  (`plan-lens` writes `devpost/design-brief.md`) and built by a coding
  agent through **CLAD + Lens Studio MCP**. `devpost/design-brief.md` in
  this repo is a **draft brief to feed that flow**, not skill-pack output.
- Remaining to submit: run the official flow on Windows/Mac
  (`BUILD-GUIDE.md`, exact steps), verify in preview, record <2 min public
  YouTube demo **of the Lens Studio preview**, submit on Devpost.
  Registration/submission need the entrant's own tap — not done here.

## What's in the repo
| Path | What |
|---|---|
| `index.html` + `src/logic.mjs` | Playable web preview; pure timer logic |
| `test/logic.test.mjs` | Unit tests — `node --test` (6 tests) |
| `lens/Assets/Scripts/*.ts` | Lens Studio TypeScript: timer core, pot component spec, pinch contract |
| `lens/Assets/Materials/RingMaterial.md` | Ring material graph spec + reference fragment |
| `lens/scene-spec.json` | Scene objects, positions (cm), text budget |
| `devpost/design-brief.md` | Draft brief for `plan-lens` (see gaps) |
| `BUILD-GUIDE.md` | Exact Windows/Mac steps: Lens Studio → CLAD → skill pack → preview → video → submit |
| `PITCH.md` / `SUBMISSION-DRAFT.md` / `VIDEO-SCRIPT.md` | Pitch, Devpost form draft, <2 min video script |
| `assets/logo.png`, `assets/share-card.png` | Glossy logo + share card (PNG) |
| `video/simmer-preview.mp4` | Web-preview demo video (NOT Lens footage) |

## Run / test
```bash
node --test            # logic tests
python3 -m http.server # then open index.html (module import needs http)
```

## Design choices (against the judging notes)
- **Augment the real room**, don't simulate a new one: rings sit on real pots.
- **One focal point** per pot; text budget = mm:ss + one 8-word tip.
- **Hands free / eyes up**: the cook keeps cooking; done = solid ring +
  chime + one pulse, readable from the sink.
- Progress is arc length + digits, never color alone.

Author: Agung Premana (Lyso), GitHub agungvg. License: MIT.
