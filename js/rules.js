(() => {
  const sections = [...document.querySelectorAll("[data-rule-section]")];
  const navLinks = [...document.querySelectorAll("#ruleNav a")];
  const search = document.querySelector("#ruleSearch");
  const contentWrap = document.querySelector(".rulebook-content-section");
  const backTop = document.querySelector(".back-to-top");

  if (window.lucide) window.lucide.createIcons();

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.hash === `#${id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  navLinks.forEach((link) =>
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.hash);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
      history.replaceState(null, "", link.hash);
      setActive(target.id);
    }),
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.15, 0.35] },
    );
    sections.forEach((section) => observer.observe(section));
  }

  const filterRules = () => {
    const term = search.value.trim().toLocaleLowerCase();
    let matchCount = 0;
    sections.forEach((section) => {
      const rules = [...section.querySelectorAll("ol li")];
      const titleMatches = section
        .querySelector("h2")
        .textContent.toLocaleLowerCase()
        .includes(term);
      let sectionHasMatch = !term || titleMatches;
      rules.forEach((rule) => {
        const matches =
          !term ||
          titleMatches ||
          rule.textContent.toLocaleLowerCase().includes(term);
        rule.hidden = !matches;
        if (matches) {
          sectionHasMatch = true;
          matchCount++;
        }
      });
      const proseMatches = [
        ...section.querySelectorAll(".rule-prose,.rule-callout"),
      ].some((node) => node.textContent.toLocaleLowerCase().includes(term));
      if (term && proseMatches) sectionHasMatch = true;
      section.hidden = !sectionHasMatch;
      if (term && titleMatches && !rules.length) matchCount++;
    });
    contentWrap.classList.toggle(
      "no-results",
      Boolean(term) && matchCount === 0,
    );
  };

  search?.addEventListener("input", filterRules);
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName) &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      event.preventDefault();
      search?.focus();
    }
    if (event.key === "Escape" && document.activeElement === search) {
      search.value = "";
      filterRules();
      search.blur();
    }
  });

  const updateTopButton = () =>
    backTop?.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();
  backTop?.addEventListener("click", () =>
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    }),
  );

  if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.from(".rulebook-heading > *", {
      y: 18,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "all",
    });
  }
})();
