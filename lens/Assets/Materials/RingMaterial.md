# Ring material (recreate as material graph in Lens Studio)

STATUS: specification + reference fragment; Lens Studio materials are
node graphs, so CLAD recreates this in-editor and verifies in preview.

Uniforms: `uProgress` 0..1, `uColor` (per pot), `uHover` 0..1, `uDone` 0..1.
Geometry: flat torus / annulus facing the cook, 14 cm diameter, 1.2 cm band.

Fragment logic (reference, GLSL-flavoured):
```glsl
float angle = atan(uv.y - 0.5, uv.x - 0.5) / 6.2831853 + 0.5; // 0 at top-ish
float filled = step(angle, uProgress);
vec3 col = mix(uColor * 0.18, uColor, filled);          // dim track, lit arc
col *= 1.0 + 0.35 * uHover;                              // hover brighten
col = mix(col, vec3(1.0), uDone * 0.55);                 // done: warm white
float alpha = mix(0.35, 0.95, filled);
```
Additive-ish transparent, depth-write off, render after steam.
Accessibility: progress is ALSO encoded by arc length + mm:ss label, never
by color alone.
