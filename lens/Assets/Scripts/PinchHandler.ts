// PinchHandler.ts — interaction spec for CLAD to implement with the
// Spectacles Interaction Kit (SIK) in Lens Studio preview.
// STATUS: spec, not verified code. Preview provides simulated hand + pinch.
//
// Interaction contract (keep it this small — glasses, wet hands, no menus):
//  1. Gaze/point at a pot ring -> ring brightens (hover), label appears.
//  2. Pinch -> SimmerPotComponent.onPinch() (start / pause / resume / reset).
//  3. No pinch targets smaller than 6 cm at arm's length; rings are 14 cm.
//  4. Nothing is head-locked. Rings are world-anchored above each pot and
//     stay put when the cook turns to the sink — that is the whole point.
//  5. Done state must be readable from across the kitchen: solid ring +
//     chime + one gentle pulse. No notification stack, no text wall.
export const PINCH_SPEC = {
  ringDiameterCm: 14,
  minTargetCm: 6,
  anchorHeightCmAbovePot: 18,
  hoverBrighten: 1.35,
  donePulseMs: 900,
} as const;
