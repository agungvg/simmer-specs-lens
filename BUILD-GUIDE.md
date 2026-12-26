# Build guide — exact steps (Windows 11 laptop or Mac)

Why not the Linux VM: Lens Studio 5.25 is Windows 11 / macOS 12+ only
(official Resources page, verified 2026-12-26). No Linux build exists;
VMs are unsupported. Use Lyso's Windows laptop. Budget ~1–2 hours
(CLAD builds can take 30+ min). Deadline 25 Jan 2027, 17:00 ET.

## 0. Prereqs
- [ ] Windows 11 (64-bit) or macOS 12+, 8 GB RAM+, GPU per Snap minimums
- [ ] Node.js + Git installed (`node -v`, `git --version` in PowerShell)
- [ ] A coding agent with skills + CLAD guide: Claude Code, Codex, or Cursor
- [ ] Devpost account (register for Round 3 — entrant's own tap)

## 1. Install Lens Studio
1. Download Lens Studio **5.25+** from https://ar.snap.com/download
   (5.25 fixes developer-platform sign-in for CLAD; if still blocked,
   fall back to 5.23.2 — official FAQ).
2. Install, launch, sign in if prompted.

## 2. Create the SPECS project
1. Lens Studio home → **SPECS** → **Base Template**.
2. **File > Save As** → save as `Simmer` in a fresh folder.
   (This folder — with `.esproj` + `.mcp.json` — becomes the repo root
   for the Lens project files.)

## 3. Start the agent in the project folder
1. Keep Lens Studio **open first** (it creates the Lens Studio MCP
   connection), then open a terminal **in the project folder**.
2. Start your coding agent there; approve the `lens-studio` MCP server
   when asked. Verify the agent can see Lens Studio tools.

## 4. Install CLAD
Follow Snap's setup guide for your agent (links on
https://learn-specs.devpost.com/resources — Claude Code / Codex / Cursor).
Verify CLAD skills/agents appear (e.g. `specs-experience-builder`).
Stuck: official Troubleshoot MCP / Troubleshoot Plugin guides; Discord
#specs-general.

## 5. Install the Devpost Learn skill pack + plan
```powershell
npx skills add challengepost/learn-specs --all -y
```
Then tell the agent: **"Run the plan-lens skill."** (~20–30 min interview;
feed it `devpost/design-brief.md` from this repo as the starting idea —
the skill must still interview and write its own
`devpost/design-brief.md` in the project folder. That file is required
in the submitted repo.)

## 6. Build with CLAD
Clear the chat, then ask CLAD to build from the brief, handing it this
repo's `lens/` source as reference implementation:
- `lens/scene-spec.json` — objects/positions/text budget
- `lens/Assets/Scripts/SimmerTimer.ts` — timer state machine (tested logic)
- `lens/Assets/Scripts/PinchHandler.ts` — interaction contract
- `lens/Assets/Materials/RingMaterial.md` — ring material spec
CLAD recreates scene/materials in-editor; verify API names against 5.25.

## 7. Verify in preview (the proof that counts)
- [ ] Preview: 3 rings anchored, nothing head-locked
- [ ] Simulated pinch: start → pause → resume → done → reset, each pot
- [ ] Steam rate rises with progress; done = solid ring + chime + tip
- [ ] mm:ss correct; text budget respected (no panels)
- [ ] Screenshot the preview for the repo (real proof, replaces nothing)

## 8. Demo video (<2 min, public YouTube)
Follow `VIDEO-SCRIPT.md`. Must include screen recording of the Lens
Studio preview showing the full loop start→done; pitch in first 30s;
own voice/words; English or English captions.

## 9. Repo + submit (entrant tap)
1. Commit Lens Studio project files + `devpost/` + this package's docs
   to https://github.com/agungvg/simmer-specs-lens (public), push.
2. Devpost: fill from `SUBMISSION-DRAFT.md` (rewritten in own words),
   add repo + YouTube links, submit before **25 Jan 2027, 17:00 ET**.
3. Optional feedback sessions: Before It Ships 8 Jan 11AM ET,
   Will It Ship 21 Jan 11AM ET (official Resources page).
