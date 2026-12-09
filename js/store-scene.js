import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const kitGlow = {
  diamond: 0x3ee5ec,
  enchanted: 0xa76cff,
  netherite: 0xd98643,
  ultimate: 0x68ed74,
};

export function createArmoryScene(canvas, initialKit) {
  if (!canvas || !window.WebGLRenderingContext) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return null;
  }

  const host = canvas.parentElement;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0, 9);
  renderer.setPixelRatio(
    Math.min(devicePixelRatio || 1, innerWidth < 760 ? 0.55 : 0.78),
  );
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const ambient = new THREE.HemisphereLight(0xeafff0, 0x111811, 1.1);
  scene.add(ambient);
  const key = new THREE.PointLight(0x8affaa, 26, 14);
  key.position.set(0, 1.3, 3);
  scene.add(key);
  const rim = new THREE.PointLight(
    kitGlow[initialKit] || kitGlow.ultimate,
    22,
    12,
  );
  rim.position.set(0, -1.4, -1.5);
  scene.add(rim);

  const count = innerWidth < 760 ? 42 : 76;
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 7.2;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    phases[i] = Math.random() * Math.PI * 2;
    speeds[i] = 0.15 + Math.random() * 0.35;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pointsMaterial = new THREE.PointsMaterial({
    color: 0xc6ffd2,
    size: 0.031,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, pointsMaterial);
  scene.add(points);

  document.addEventListener("oaksmp:kit-change", (event) => {
    const color = kitGlow[event.detail.kit.id] || kitGlow.ultimate;
    rim.color.setHex(color);
    pointsMaterial.color.setHex(color);
  });

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  host.addEventListener(
    "pointermove",
    (event) => {
      if (reduced || innerWidth < 760) return;
      const box = host.getBoundingClientRect();
      pointer.tx = ((event.clientX - box.left) / box.width - 0.5) * 0.22;
      pointer.ty = ((event.clientY - box.top) / box.height - 0.5) * 0.16;
    },
    { passive: true },
  );
  host.addEventListener(
    "pointerleave",
    () => {
      pointer.tx = 0;
      pointer.ty = 0;
    },
    { passive: true },
  );

  const resize = () => {
    const box = host.getBoundingClientRect();
    if (!box.width || !box.height) return;
    renderer.setSize(box.width, box.height, false);
    camera.aspect = box.width / box.height;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  let raf = 0,
    last = 0,
    paused = document.hidden;
  const tick = (time) => {
    raf = requestAnimationFrame(tick);
    if (paused || time - last < 32) return;
    last = time;
    if (!reduced) {
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;
      camera.position.x = pointer.x;
      camera.position.y = pointer.y;
      camera.lookAt(0, 0, 0);
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += 0.0012 * speeds[i];
        positions[i * 3] += Math.sin(time * 0.00045 + phases[i]) * 0.0007;
        if (positions[i * 3 + 1] > 2.7) positions[i * 3 + 1] = -2.7;
      }
      geometry.attributes.position.needsUpdate = true;
      points.rotation.z = Math.sin(time * 0.00012) * 0.035;
      rim.intensity = 20 + Math.sin(time * 0.001) * 3;
    }
    renderer.render(scene, camera);
  };
  document.addEventListener("visibilitychange", () => {
    paused = document.hidden;
  });
  raf = requestAnimationFrame(tick);
  return {
    dispose() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      renderer.dispose();
    },
  };
}
