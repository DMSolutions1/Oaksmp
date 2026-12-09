// A lightweight atmospheric particle layer complements the locally-rendered landscape.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js")
    .then((THREE) => {
      const host = document.querySelector("#world");
      if (!host) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        });
      } catch {
        return;
      } // CSS landscape remains the WebGL fallback.

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 90);
      camera.position.set(0, 1.5, 12);
      renderer.setPixelRatio(
        Math.min(devicePixelRatio, innerWidth < 700 ? 0.5 : 0.7),
      );
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const particleCount = innerWidth < 700 ? 16 : 34;
      const particlePositions = new Float32Array(particleCount * 3);
      const particlePhases = new Float32Array(particleCount);
      const particleSpeeds = new Float32Array(particleCount);
      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 16;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 7;
        particlePhases[i] = Math.random() * Math.PI * 2;
        particleSpeeds[i] = 0.16 + Math.random() * 0.24;
      }
      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3),
      );
      const particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
          color: 0xb5ff83,
          size: 0.045,
          transparent: true,
          opacity: 0.78,
          sizeAttenuation: true,
        }),
      );
      scene.add(particles);

      let targetX = 0,
        targetY = 0,
        frame = 0,
        lastRender = 0,
        visible = true;
      const hero = host.parentElement;
      hero?.addEventListener(
        "pointermove",
        (event) => {
          const bounds = host.getBoundingClientRect();
          targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.5;
          targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.22;
        },
        { passive: true },
      );
      hero?.addEventListener(
        "pointerleave",
        () => {
          targetX = 0;
          targetY = 0;
        },
        { passive: true },
      );

      const resize = () => {
        const width = host.clientWidth,
          height = host.clientHeight;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        requestFrame();
      };
      if ("ResizeObserver" in window) new ResizeObserver(resize).observe(host);
      else window.addEventListener("resize", resize, { passive: true });
      resize();

      function stopFrame() {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      }
      function requestFrame() {
        if (!frame && visible && !document.hidden)
          frame = requestAnimationFrame(renderFrame);
      }
      function renderFrame() {
        frame = 0;
        if (!visible || document.hidden) return;
        frame = requestAnimationFrame(renderFrame);
        const now = performance.now();
        if (now - lastRender < 1000 / 30) return;
        lastRender = now;
        const time = now * 0.001;

        particles.rotation.y = time * 0.018;
        for (let i = 0; i < particleCount; i++) {
          const offset = i * 3;
          particlePositions[offset + 1] += particleSpeeds[i] / 30;
          if (particlePositions[offset + 1] > 3.8)
            particlePositions[offset + 1] = -3.8;
          particlePositions[offset] +=
            Math.sin(time * 0.4 + particlePhases[i]) * 0.0015;
        }
        particleGeometry.attributes.position.needsUpdate = true;
        camera.position.x += (targetX - camera.position.x) * 0.025;
        camera.position.y += (1.5 - targetY - camera.position.y) * 0.025;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      }
      if ("IntersectionObserver" in window) {
        const visibilityObserver = new IntersectionObserver(
          (entries) => {
            visible = entries[0].isIntersecting;
            if (visible) requestFrame();
            else stopFrame();
          },
          { threshold: 0.01 },
        );
        visibilityObserver.observe(host);
      }
      document.addEventListener("visibilitychange", () =>
        document.hidden ? stopFrame() : requestFrame(),
      );
      requestFrame();
    })
    .catch(() => {});
}
