(() => {
  const items = document.querySelectorAll(".community-reveal");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    items.forEach((item) => observer.observe(item));
  }

  const config = window.OAKSMP_CONNECTION_CONFIG || {};
  const configuredAddress =
    typeof config.serverAddress === "string" &&
    config.serverAddress.trim() !== "" &&
    !/^\[.*\]$/.test(config.serverAddress.trim());
  const port = Number(config.bedrockPort);
  const configuredPort = Number.isInteger(port) && port > 0 && port <= 65535;

  document.querySelectorAll("[data-server-address]").forEach((input) => {
    input.value = configuredAddress
      ? config.serverAddress.trim()
      : "[SERVER_IP]";
    input.addEventListener("focus", () => input.select());
    input.addEventListener("click", () => input.select());
  });

  const javaStatus = document.querySelector("[data-java-status]");
  if (javaStatus)
    javaStatus.textContent = config.javaSupported
      ? "SUPPORTED"
      : "NOT CONFIGURED";
  const bedrockStatus = document.querySelector("[data-bedrock-status]");
  if (bedrockStatus)
    bedrockStatus.textContent = config.bedrockSupported
      ? "SUPPORTED"
      : "NOT CONFIGURED";

  const addressState = document.querySelector("[data-address-state]");
  if (addressState) {
    addressState.textContent = configuredAddress
      ? config.bedrockSupported && !configuredPort
        ? "BEDROCK PORT PENDING"
        : "READY TO CONNECT"
      : "CONNECTION DETAILS PENDING";
  }
  const portRow = document.querySelector("[data-bedrock-port-row]");
  if (portRow && configuredPort && config.bedrockSupported) {
    portRow.hidden = false;
    portRow.querySelector("[data-bedrock-port]").textContent = String(port);
  }
  const bedrockNote = document.querySelector("[data-bedrock-join-note]");
  if (bedrockNote && configuredPort)
    bedrockNote.textContent = `Bedrock port: ${port}.`;

  async function copyAddress(button) {
    const area = button.closest("[data-copy-area]");
    const input =
      area?.querySelector("[data-server-address]") ||
      document.querySelector(".hub-connection [data-server-address]");
    const feedback =
      area?.querySelector("[data-copy-feedback]") ||
      button.closest(".hub-final-inner")?.querySelector("[data-copy-feedback]");
    const label = button.querySelector("[data-copy-label]");

    if (!configuredAddress) {
      if (feedback)
        feedback.textContent = "Server IP has not been configured yet.";
      return;
    }

    let copied = false;
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(config.serverAddress.trim());
        copied = true;
      }
    } catch {}

    if (!copied && input) {
      input.focus();
      input.select();
      try {
        copied = document.execCommand("copy");
      } catch {}
    }

    if (copied) {
      if (label) label.textContent = "COPIED!";
      if (feedback) feedback.textContent = "Server IP copied to clipboard.";
      window.setTimeout(() => {
        if (label)
          label.textContent = button.classList.contains("hub-final-copy")
            ? "COPY SERVER IP"
            : "COPY IP";
      }, 1800);
    } else {
      if (input) {
        input.focus();
        input.select();
      }
      if (feedback)
        feedback.textContent = "Address selected. Copy it to your clipboard.";
    }
  }

  document.querySelectorAll("[data-community-copy-ip]").forEach((button) => {
    button.addEventListener("click", () => copyAddress(button));
  });

  const lightbox = document.querySelector("[data-gallery-lightbox]");
  const previewImage = lightbox?.querySelector("[data-lightbox-image]");
  const previewCaption = lightbox?.querySelector("[data-lightbox-caption]");
  document.querySelectorAll("[data-gallery-open]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!lightbox || !previewImage) return;
      previewImage.src = button.dataset.imageSrc;
      previewImage.alt = button.dataset.imageAlt || "";
      if (previewCaption)
        previewCaption.textContent = button.dataset.imageCaption || "";
      lightbox.showModal();
    });
  });
  lightbox
    ?.querySelector("[data-gallery-close]")
    ?.addEventListener("click", () => lightbox.close());
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
})();
