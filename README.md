# Particle Galaxy — Three.js + TypeScript

A spinning spiral galaxy made of 14,000 points: one loop places the stars, a
spin angle that grows with radius makes the spiral, additive blending makes the
overlaps glow, and a clock turns it. About 50 lines of Three.js.

Part of the Codegiz **Build It in the Browser** series.
- 📺 Video: https://www.youtube.com/@codegiz
- ✍️ Write-up: https://www.codegiz.com

## Run it

```bash
npm install
npm run dev
```

Open the local URL Vite prints. Edit `src/main.ts` and the galaxy hot-reloads.

> This repo is the runnable project (Vite + TypeScript). `demo/` is a no-build
> mirror used to record the video (vendored three, a capture hook); `capture/`
> is the deterministic recorder.

## The one idea

Each star is twisted further out the farther it sits from the center — that's
the spiral:

```ts
const r = Math.random() * RADIUS;
const branchAngle = ((i % BRANCHES) / BRANCHES) * Math.PI * 2;
const spinAngle = r * SPIN;            // grows with radius → spiral
positions[i3]     = Math.cos(branchAngle + spinAngle) * r + scatter();
positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + scatter();
```

Tweak `BRANCHES`, the two colors, or `SPIN` for a completely different galaxy.

## Record it to video

```bash
node capture/capture.mjs --frames=400   # progress 0→1 = one full turn (seamless loop)
```

Drives the scene headlessly frame-by-frame and encodes with ffmpeg — no screen
recording, no jitter.

---

Built by Claude AI for Codegiz · part of the Build It in the Browser series.
