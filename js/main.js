const toast = document.querySelector(".toast");
function notify(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.oaksToastTimer);
  window.oaksToastTimer = setTimeout(
    () => toast.classList.remove("show"),
    2600,
  );
}

const connectionConfig = window.OAKSMP_CONNECTION_CONFIG || {};
const configuredServerAddress =
  typeof connectionConfig.serverAddress === "string" &&
  connectionConfig.serverAddress.trim() !== "" &&
  !/^\[.*\]$/.test(connectionConfig.serverAddress.trim())
    ? connectionConfig.serverAddress.trim()
    : "";

if (configuredServerAddress) {
  document.querySelectorAll("[data-server-address]").forEach((node) => {
    node.textContent = configuredServerAddress;
  });
}

async function writeClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {}
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    field.remove();
  }
  if (!copied) throw new Error("Clipboard copy failed");
}

document.querySelectorAll("[data-copy-ip]").forEach((button) =>
  button.addEventListener("click", async () => {
    if (!configuredServerAddress) {
      notify("Server IP is not configured yet.");
      return;
    }
    const label = button.querySelector("[data-copy-label]") || button;
    const originalLabel = label.textContent.trim();
    try {
      await writeClipboard(configuredServerAddress);
      label.textContent = "COPIED!";
      button.classList.add("is-copied");
      clearTimeout(button.copyFeedbackTimer);
      button.copyFeedbackTimer = window.setTimeout(() => {
        label.textContent = originalLabel;
        button.classList.remove("is-copied");
      }, 1800);
    } catch {
      notify("Copy unavailable. Server address: " + configuredServerAddress);
    }
  }),
);

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
function closeMenu() {
  nav?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-label", "Open navigation");
}
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
});
nav
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.querySelectorAll("[data-placeholder]").forEach((link) =>
  link.addEventListener("click", (event) => {
    event.preventDefault();
    notify("Community invite link will be added soon.");
  }),
);

const dialog = document.querySelector(".modal");
function makeInventorySlot(item) {
  const text = item.textContent.trim();
  const match = text.match(/^(\d+)\s+(.+)$/);
  const count = match?.[1] || (text.startsWith("Full ") ? "SET" : "1");
  const label = match?.[2] || text;
  const lower = label.toLowerCase();
  const type = lower.includes("armor")
    ? "armor"
    : lower.includes("tool")
      ? "tool"
      : lower.includes("carrot")
        ? "carrot"
        : lower.includes("apple")
          ? "apple"
          : lower.includes("porkchop")
            ? "porkchop"
            : lower.includes("totem")
              ? "totem"
              : "item";
  const slot = document.createElement("div");
  slot.className = "inventory-slot";
  slot.setAttribute("role", "listitem");
  const glyph = document.createElement("span");
  glyph.className = `inventory-glyph ${type}`;
  glyph.setAttribute("aria-hidden", "true");
  const quantity = document.createElement("span");
  quantity.className = "slot-count";
  quantity.textContent = count;
  const name = document.createElement("span");
  name.className = "slot-name";
  name.textContent = label;
  slot.append(glyph, quantity, name);
  slot.setAttribute("aria-label", `${count} ${label}`);
  return slot;
}
document.querySelectorAll("[data-open-kit]").forEach((button) =>
  button.addEventListener("click", () => {
    const card = button.closest("[data-kit-card]");
    if (!card || !dialog) return;
    dialog.querySelector("[data-modal-title]").textContent = card.dataset.name;
    dialog.querySelector("[data-modal-price]").replaceChildren(
      Object.assign(document.createElement("strong"), {
        textContent: card.dataset.price,
      }),
      Object.assign(document.createElement("span"), {
        textContent: "INR · checkout unavailable",
      }),
    );
    const inventory = dialog.querySelector("[data-modal-items]");
    inventory.replaceChildren(
      ...[...card.querySelectorAll(".product-items li")].map(makeInventorySlot),
    );
    dialog.dataset.skin = card.dataset.skin;
    const cardArtwork = card.querySelector(".kit-artwork");
    const modalArtwork = dialog.querySelector("[data-modal-artwork]");
    if (cardArtwork && modalArtwork) {
      modalArtwork.src = cardArtwork.src;
      modalArtwork.alt = cardArtwork.alt;
    }
    dialog.showModal();
  }),
);
dialog
  ?.querySelector(".modal-close")
  ?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const animatedCards = document.querySelectorAll(
  ".product,.owner-card,.vote-card,.rule-card,.support-card",
);
animatedCards.forEach((card) => card.classList.add("reveal"));
const revealItems = document.querySelectorAll(".reveal");
if (reduceMotion) {
  document.documentElement.classList.add("reduced-motion");
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("gsap-reveal");

  gsap.utils.toArray(".reveal").forEach((item) => {
    if (item.classList.contains("about-image")) {
      gsap.set(item, { opacity: 0, x: 24, y: 0, scale: 0.99 });
    } else {
      gsap.set(item, { opacity: 0, y: 18 });
    }
  });

  ScrollTrigger.batch(".reveal", {
    start: "top 90%",
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.68,
        ease: "power3.out",
        stagger: 0.055,
        overwrite: true,
        clearProps: "transform",
        onComplete: () =>
          batch.forEach((item) => item.classList.add("is-visible")),
      }),
  });

  if (document.querySelector(".hero")) {
    const heroLines = gsap.utils.toArray(".hero h1 .hero-line > span");
    if (heroLines.length) gsap.set(heroLines, { yPercent: 115 });

    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".hero-kicker", { y: 14, opacity: 0, duration: 0.5 })
      .from(
        ".hero-status-badge",
        { y: 12, opacity: 0, duration: 0.45 },
        "-=.34",
      )
      .to(
        heroLines,
        {
          yPercent: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: "power4.out",
        },
        "-=.3",
      )
      .from(".hero-tag", { y: 14, opacity: 0, duration: 0.5 }, "-=.55")
      .from(".hero-copy p", { y: 15, opacity: 0, duration: 0.52 }, "-=.4")
      .from(
        ".hero-actions .btn",
        { y: 12, opacity: 0, duration: 0.45, stagger: 0.08 },
        "-=.3",
      )
      .from(".server-box", { y: 12, opacity: 0, duration: 0.45 }, "-=.3")
      .from(
        ".world-stat",
        { y: 26, opacity: 0, duration: 0.55, stagger: 0.09 },
        "-=.35",
      );
  }

  ScrollTrigger.refresh();
} else if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("io-reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }),
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
