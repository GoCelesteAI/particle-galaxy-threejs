import * as THREE from "./vendor/three.module.js";

// A spinning particle galaxy. The galaxy is generated once into a single
// BufferGeometry; the live page auto-rotates it on a clock. A capture hook
// (window.__demo) lets the headless recorder drive rotation by frame instead,
// so progress 0 → 1 is exactly one full turn (a seamless loop).

const canvas = document.getElementById("bg");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setClearColor(0x05060a, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 3.2, 6);
camera.lookAt(0, 0, 0);

// --- galaxy parameters ---
const COUNT = 14000;
const BRANCHES = 3;
const RADIUS = 5;
const SPIN = 1.1;
const RANDOMNESS = 0.45;
const RAND_POWER = 3;
const INSIDE = new THREE.Color(0xff6030);
const OUTSIDE = new THREE.Color(0x1b3984);

const positions = new Float32Array(COUNT * 3);
const colors = new Float32Array(COUNT * 3);
for (let i = 0; i < COUNT; i++) {
  const i3 = i * 3;
  const r = Math.random() * RADIUS;
  const branchAngle = ((i % BRANCHES) / BRANCHES) * Math.PI * 2;
  const spinAngle = r * SPIN;

  const rand = () => Math.pow(Math.random(), RAND_POWER) * (Math.random() < 0.5 ? 1 : -1) * RANDOMNESS * r;
  positions[i3] = Math.cos(branchAngle + spinAngle) * r + rand();
  positions[i3 + 1] = rand() * 0.5;
  positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + rand();

  const c = INSIDE.clone().lerp(OUTSIDE, r / RADIUS);
  colors[i3] = c.r; colors[i3 + 1] = c.g; colors[i3 + 2] = c.b;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
const material = new THREE.PointsMaterial({
  size: 0.025, sizeAttenuation: true, depthWrite: false,
  blending: THREE.AdditiveBlending, vertexColors: true,
});
const galaxy = new THREE.Points(geometry, material);
scene.add(galaxy);

function resize(w, h) {
  const W = w || window.innerWidth, H = h || window.innerHeight;
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
}

function renderAt(rotation) {
  galaxy.rotation.y = rotation;
  renderer.render(scene, camera);
}

// --- live: auto-spin on a clock ---
const clock = new THREE.Clock();
let live = true;
function tick() {
  if (!live) return;
  renderAt(clock.getElapsedTime() * 0.18);
  requestAnimationFrame(tick);
}
window.addEventListener("resize", () => resize());
resize();
tick();

// --- capture hook: progress 0→1 = one full revolution (seamless loop) ---
window.__demo = {
  renderAt(progress, w, h) {
    live = false;
    if (w && h) resize(w, h);
    renderAt(progress * Math.PI * 2);
  },
  ready: true,
};
