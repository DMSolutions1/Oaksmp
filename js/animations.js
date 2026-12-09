// Lightweight, progressive motion enhancements for the existing OAKSMP UI.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const header = document.querySelector(".site-header");
  const pointerMotion = fineHover.matches && window.innerWidth > 760;

  // Keep the header available at all scroll positions; only condense its nav.
  let scrollQueued = false;
  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 16);
    scrollQueued = false;
  };
  const onScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateHeader);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateHeader();

  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("motion-paused", document.hidden);
  });

  // A sparse, static field keeps particles decorative and inexpensive.
  const hero = document.querySelector(".hero");
  if (hero && !reduceMotion.matches && !hero.querySelector(".hero-particles")) {
    const field = document.createElement("div");
    field.className = "hero-particles";
    field.setAttribute("aria-hidden", "true");
    let seed = 37;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 14; i += 1) {
      const particle = document.createElement("i");
      particle.className = "hero-particle";
      particle.style.setProperty("--left", `${8 + random() * 84}%`);
      particle.style.setProperty("--top", `${12 + random() * 74}%`);
      particle.style.setProperty("--drift", `${-12 + random() * 24}px`);
      particle.style.setProperty("--duration", `${11 + random() * 10}s`);
      particle.style.setProperty("--delay", `${-random() * 18}s`);
      field.append(particle);
    }
    hero.append(field);
  }

  // Small click feedback is decorative; the original button action is untouched.
  document
    .querySelectorAll(".btn,.nav-cta,.buy-kit-button,.preview-kit-button,.purchase-discord-button")
    .forEach((button) => {
      button.addEventListener("pointerdown", (event) => {
        if (reduceMotion.matches || event.button !== 0) return;
        const bounds = button.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        button.append(ripple);
        ripple.addEventListener("animationend", () => ripple.remove(), { once: true });

        for (let i = 0; i < 5; i += 1) {
          const pixel = document.createElement("i");
          const angle = (Math.PI * 2 * i) / 5;
          pixel.className = "pixel-particle";
          pixel.style.left = `${x}px`;
          pixel.style.top = `${y}px`;
          pixel.style.setProperty("--dx", `${Math.cos(angle) * 14}px`);
          pixel.style.setProperty("--dy", `${Math.sin(angle) * 14}px`);
          button.append(pixel);
          pixel.addEventListener("animationend", () => pixel.remove(), { once: true });
        }
      });

      if (!pointerMotion || reduceMotion.matches || !gsap) return;
      button.classList.add("is-magnetic");
      const moveX = gsap.quickTo(button, "x", { duration: 0.35, ease: "power3.out" });
      const moveY = gsap.quickTo(button, "y", { duration: 0.35, ease: "power3.out" });
      button.addEventListener("pointermove", (event) => {
        const bounds = button.getBoundingClientRect();
        moveX(((event.clientX - bounds.left) / bounds.width - 0.5) * 3.5);
        moveY(((event.clientY - bounds.top) / bounds.height - 0.5) * 2.5);
      });
      button.addEventListener("pointerleave", () => { moveX(0); moveY(0); });
      button.addEventListener("blur", () => { moveX(0); moveY(0); });
    });

  // Limit tilt and spotlight to product, rank, and owner cards on fine pointers.
  if (pointerMotion && !reduceMotion.matches) {
    document.querySelectorAll(".product,.rank-card,.owner-card").forEach((card) => {
      const isProduct = card.matches(".product");
      const strength = isProduct ? 2.4 : 1.7;
      const tilt = { x: 0, y: 0 };
      const apply = () => {
        card.style.setProperty("--tilt-x", `${tilt.x}deg`);
        card.style.setProperty("--tilt-y", `${tilt.y}deg`);
      };
      const moveX = gsap ? gsap.quickTo(tilt, "x", { duration: 0.25, ease: "power2.out", onUpdate: apply }) : null;
      const moveY = gsap ? gsap.quickTo(tilt, "y", { duration: 0.25, ease: "power2.out", onUpdate: apply }) : null;
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        if (isProduct) card.style.setProperty("--pointer-glow", `${50 + x * 18}% ${30 + y * 18}%`);
        if (moveX && moveY) { moveX(x * strength); moveY(-y * strength); }
        else { tilt.x = x * strength; tilt.y = -y * strength; apply(); }
      });
      const reset = () => {
        card.style.removeProperty("--pointer-glow");
        if (moveX && moveY) { moveX(0); moveY(0); }
        else { tilt.x = 0; tilt.y = 0; apply(); }
      };
      card.addEventListener("pointerleave", reset);
      card.addEventListener("blur", reset, true);
    });
  }

  if (gsap && ScrollTrigger && !reduceMotion.matches) {
    if (document.querySelector(".hero-copy")) {
      gsap.to(".hero-copy", {
        yPercent: -4,
        opacity: 0.72,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
      });
    }
    const aboutImage = document.querySelector(".about-image");
    if (aboutImage && window.innerWidth >= 900) {
      gsap.fromTo(aboutImage, { backgroundPosition: "50% 42%" }, {
        backgroundPosition: "50% 58%",
        ease: "none",
        scrollTrigger: { trigger: ".about-section", start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }
    ScrollTrigger.refresh();
  }

  // Restored pages can retain scroll position in the back/forward cache.
  window.addEventListener("pageshow", () => {
    updateHeader();
    if (ScrollTrigger && !reduceMotion.matches) ScrollTrigger.refresh();
  });
})();
