// SimmerPotComponent.ts — binds one SimmerTimer to scene objects.
// STATUS: UNVERIFIED in Lens Studio (authored on Linux, see README gaps).
// Intended wiring (CLAD, in preview): attach to each pot anchor; assign
// ringMesh (torus, RingMaterial), labelText (Text3D, <= 6 chars visible),
// steamEmitter (particle system), chimeAudio (AudioComponent).
// Design rule from Devpost judging notes: ONE focal point per pot, almost
// no text in view — the ring IS the interface; label shows only mm:ss.

import { SimmerTimer } from "./SimmerTimer";

// Lens Studio component shape (verify decorators vs 5.25 docs in CLAD):
// @component
// export class SimmerPotComponent extends BaseScriptComponent {
//   @input ringObject: SceneObject;
//   @input labelText: Text;            // mm:ss only
//   @input steamObject: SceneObject;
//   @input chime: AudioComponent;
//   @input minutes: number = 7;
//   private timer = new SimmerTimer("pot", 7 * 60);
//   onAwake() { this.createEvent("UpdateEvent").bind(this.onUpdate); }
//   onPinch() {                       // wired from PinchHandler / SIK button
//     const was = this.timer.state;
//     this.timer.pinch();
//     if (was !== "done" && this.timer.state === "running") this.pulse();
//   }
//   private onUpdate = () => {
//     const before = this.timer.state;
//     this.timer.tick(getDeltaTime());
//     this.render();
//     if (before !== "done" && this.timer.state === "done") this.celebrate();
//   };
//   private render() {
//     // Ring: drive material uniform uProgress (see Materials/RingMaterial.md)
//     // Steam: emission rate = 4 + 26 * timer.steamLevel particles/sec
//     // Label: formatClock(timer.remainingSec); hide entirely when idle.
//   }
//   private pulse() { /* scale ring 1 -> 1.12 -> 1, 220 ms, easeOut */ }
//   private celebrate() { /* chime once, ring turns solid, steam burst 1.2 s,
//                            tip text fades in for 6 s, then fades out */ }
// }

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return mm + ":" + ss;
}
