import * as THREE from "three";

const canvas = document.getElementById("bg") as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setClearColor(0x05060a, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 3.2, 6);
camera.lookAt(0, 0, 0);

// Galaxy parameters.
const COUNT = 14000;
const BRANCHES = 3;
const RADIUS = 5;
const SPIN = 1.1;
const RANDOMNESS = 0.45;
const RAND_POWER = 3;
const INSIDE = new THREE.Color(0xff6030);
const OUTSIDE = new THREE.Color(0x1b3984);

// One position + one color per star, packed into flat arrays.
const positions = new Float32Array(COUNT * 3);
const colors = new Float32Array(COUNT * 3);

for (let i = 0; i < COUNT; i++) {
  const i3 = i * 3;
  const r = Math.random() * RADIUS;
  const branchAngle = ((i % BRANCHES) / BRANCHES) * Math.PI * 2;
  const spinAngle = r * SPIN;
  const scatter = () => Math.pow(Math.random(), RAND_POWER) * (Math.random() < 0.5 ? 1 : -1) * RANDOMNESS * r;

  positions[i3] = Math.cos(branchAngle + spinAngle) * r + scatter();
  positions[i3 + 1] = scatter() * 0.5;
  positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + scatter();

  const mixed = INSIDE.clone().lerp(OUTSIDE, r / RADIUS);
  colors[i3] = mixed.r; colors[i3 + 1] = mixed.g; colors[i3 + 2] = mixed.b;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
  size: 0.025,
  sizeAttenuation: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexColors: true,
});

const galaxy = new THREE.Points(geometry, material);
scene.add(galaxy);

window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
renderer.setSize(window.innerWidth, window.innerHeight);

const clock = new THREE.Clock();
function tick() {
  galaxy.rotation.y = clock.getElapsedTime() * 0.18;
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();
