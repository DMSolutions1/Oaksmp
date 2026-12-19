(() => {
  "use strict";

  // Original screenshots preserve the exact inventory layout and stack counts.
  const crates = [
    {
      id: "epic-crate",
      price: 19,
      artwork: "assets/images/crates/epic-crate-art.webp",
      name: "Epic Crate",
      theme: "epic",
      tier: "DIAMOND REWARDS",
      description:
        "Fully enchanted diamond equipment, golden carrots, golden apples and additional rewards.",
      highlight: "Fully Enchanted Diamond Armor",
      preview: [
        ["Diamond Helmet", "enchanted-diamond/helmet.png"],
        ["Diamond Chestplate", "enchanted-diamond/chestplate.png"],
        ["Golden Carrots", "golden_carrot.png"],
        ["Golden Apples", "golden_apple.png"],
      ],
      specialHeading: "Featured reward",
      specialReward: "Fully Enchanted Diamond Armor",
      inventory: {
        image: "assets/images/crates/epic-crate-inventory.png",
        width: 714,
        height: 234,
        alt: "Original Epic Crate Minecraft inventory screenshot, preserving the shield, enchanted Diamond Armor, other pictured items, and visible stack counts.",
        hotspots: [
          { slot: 0, row: 0, label: "Shield" },
          { slot: 1, row: 0, label: "Fully Enchanted Diamond Helmet" },
          { slot: 2, row: 0, label: "Fully Enchanted Diamond Chestplate" },
          { slot: 3, row: 0, label: "Fully Enchanted Diamond Leggings" },
          { slot: 4, row: 0, label: "Fully Enchanted Diamond Boots" },
          { slot: 0, row: 1, label: "Golden Carrots" },
          { slot: 1, row: 1, label: "Unidentified reward stack — see original inventory" },
          { slot: 2, row: 1, label: "Golden Apples" },
          { slot: 3, row: 1, label: "Unidentified reward stack — see original inventory" },
          { slot: 4, row: 1, label: "Diamonds" },
        ],
      },
    },
    {
      id: "legendary-crate",
      price: 39,
      artwork: "assets/images/crates/legendary-crate-art.webp",
      name: "Legendary Crate",
      theme: "legendary",
      tier: "NETHERITE REWARDS",
      description:
        "Get fully enchanted Netherite Armor and a Golden Shovel worth 250,000 blocks.",
      highlight: "Fully Enchanted Netherite Armor",
      preview: [
        ["Netherite Helmet", "enchanted-netherite/helmet.png"],
        ["Netherite Chestplate", "enchanted-netherite/chestplate.png"],
        ["Golden Apples", "golden_apple.png"],
        ["Totem of Undying", "totem_of_undying.png"],
      ],
      specialHeading: "Special reward",
      specialReward: "Golden Shovel · 250,000 Blocks",
      inventory: {
        image: "assets/images/crates/legendary-crate-inventory.png",
        width: 714,
        height: 234,
        alt: "Original Legendary Crate Minecraft inventory screenshot, preserving the enchanted Netherite Armor, shield, consumables, Totem of Undying, Golden Shovel, and visible stack counts.",
        hotspots: [
          { slot: 0, row: 0, label: "Fully Enchanted Netherite Helmet" },
          { slot: 1, row: 0, label: "Fully Enchanted Netherite Chestplate" },
          { slot: 2, row: 0, label: "Fully Enchanted Netherite Leggings" },
          { slot: 3, row: 0, label: "Fully Enchanted Netherite Boots" },
          { slot: 4, row: 0, label: "Shield" },
          { slot: 0, row: 1, label: "Golden Apples" },
          { slot: 1, row: 1, label: "Enchanted Golden Apples" },
          { slot: 2, row: 1, label: "Golden Carrots" },
          { slot: 3, row: 1, label: "Totem of Undying" },
          { slot: 4, row: 1, label: "Golden Shovel · 250,000 Blocks" },
        ],
      },
    },
    {
      id: "oak-crate",
      price: 79,
      artwork: "assets/images/crates/oak-crate-art.webp",
      name: "OAK Crate",
      theme: "oak",
      tier: "LEVEL VII REWARDS",
      description:
        "Get Level VII enchanted armor and tools, 1,000,000 claim blocks, and 1,000,000 in-game money.",
      highlight: "Level VII Enchanted Armor & Tools",
      preview: [
        ["Level VII Netherite Helmet", "enchanted-netherite/helmet.png"],
        ["Level VII Netherite Sword", "enchanted-netherite/sword.png"],
        ["Level VII Netherite Axe", "enchanted-netherite/axe.png"],
        ["Level VII Netherite Pickaxe", "enchanted-netherite/pickaxe.png"],
      ],
      specialHeading: "Special reward",
      specialReward: "Golden Shovel · 1,000,000 Claim Blocks | Emerald · 1,000,000 In-game Money",
      inventory: {
        image: "assets/images/crates/oak-crate-inventory.png",
        width: 523,
        height: 176,
        alt: "Original OAK Crate Minecraft inventory screenshot, preserving the Level VII enchanted armor and tools, Emerald, Golden Shovel, Elytra, and item order.",
        hotspots: [
          { slot: 0, row: 0, label: "Level VII Enchanted Netherite Helmet" },
          { slot: 1, row: 0, label: "Level VII Enchanted Netherite Chestplate" },
          { slot: 2, row: 0, label: "Level VII Enchanted Netherite Leggings" },
          { slot: 3, row: 0, label: "Level VII Enchanted Netherite Boots" },
          { slot: 4, row: 0, label: "Level VII Enchanted Netherite Sword" },
          { slot: 0, row: 1, label: "Level VII Enchanted Netherite Axe" },
          { slot: 1, row: 1, label: "Emerald · 1,000,000 In-game Money" },
          { slot: 2, row: 1, label: "Golden Shovel · 1,000,000 Claim Blocks" },
          { slot: 3, row: 1, label: "Elytra" },
          { slot: 4, row: 1, label: "Level VII Enchanted Netherite Pickaxe" },
        ],
      },
    },
  ];

  window.OAKSMP_CRATES = Object.freeze(crates);
  const grid = document.querySelector("[data-crate-grid]");
  const dialog = document.querySelector("[data-crate-dialog]");
  const detail = document.querySelector("[data-crate-detail]");
  const checkout = window.OAKSMP_CRATE_CHECKOUT;
  if (!grid || !dialog || !detail || !checkout) return;

  const availability = new Map();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let detailsOpener = null;

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function artwork(crate, detailView = false) {
    const stage = element("div", `crate-art-stage${detailView ? " crate-art-stage--detail" : ""}`);
    const image = element("img", "crate-artwork");
    image.src = crate.artwork;
    image.alt = `${crate.name} artwork`;
    image.loading = "lazy";
    image.decoding = "async";
    stage.append(image);
    return stage;
  }

  function priceText(crate) {
    return checkout.validPrice(crate.price) ? `₹${crate.price}` : "Price coming soon";
  }

  function updatePurchaseControls(crate) {
    const ready = checkout.validPrice(crate.price) && availability.get(crate.id) === true;
    const messages = [];
    if (availability.get(crate.id) === false) messages.push("Payment QR coming soon");
    else if (!availability.has(crate.id)) messages.push("Checking payment availability…");
    const disabledReasons = [...messages];
    if (!checkout.validPrice(crate.price)) disabledReasons.unshift("Price coming soon");
    document.querySelectorAll(`[data-crate-buy="${crate.id}"]`).forEach((button) => {
      button.disabled = !ready;
      button.title = disabledReasons.join(" · ");
    });
    document.querySelectorAll(`[data-crate-status="${crate.id}"]`).forEach((node) => {
      node.textContent = messages.join(" · ");
      node.hidden = messages.length === 0;
    });
  }

  function purchaseControls(crate, opener) {
    const group = element("div", "crate-purchase");
    const price = element("strong", "crate-price", priceText(crate));
    const buy = element("button", "crate-buy-button", "BUY NOW ↗");
    buy.type = "button";
    buy.dataset.crateBuy = crate.id;
    buy.disabled = true;
    const status = element("p", "crate-payment-status");
    status.dataset.crateStatus = crate.id;
    status.setAttribute("role", "status");
    buy.addEventListener("click", async () => {
      if (buy.disabled) return;
      buy.disabled = true;
      const wasDetail = dialog.open;
      if (wasDetail) dialog.close();
      const opened = await checkout.open({
        id: crate.id,
        name: crate.name,
        price: crate.price,
        image: crate.artwork,
      }, opener || buy);
      if (!opened) {
        availability.set(crate.id, false);
        updatePurchaseControls(crate);
        if (wasDetail) openDetails(crate, opener);
      } else {
        updatePurchaseControls(crate);
      }
    });
    const line = element("div", "crate-price-line");
    line.append(price, buy);
    group.append(line, status);
    return group;
  }

  function makeCard(crate) {
    const card = element("article", `crate-card crate-card--${crate.theme}`);
    card.dataset.crate = crate.id;
    const artButton = element("button", "crate-art-button");
    artButton.type = "button";
    artButton.setAttribute("aria-label", `View ${crate.name} rewards`);
    artButton.append(artwork(crate));
    artButton.addEventListener("click", () => openDetails(crate, artButton));
    const body = element("div", "crate-card-body");
    body.append(element("span", "crate-tier", crate.tier), element("h3", "", crate.name), element("p", "crate-card-description", crate.description));
    const highlight = element("div", "crate-highlight", crate.highlight);
    body.append(highlight);
    if (crate.specialHeading === "Special reward") body.append(element("p", "crate-special", crate.specialReward));
    const preview = element("div", "crate-reward-preview");
    preview.setAttribute("aria-label", "Selected reward preview");
    crate.preview.forEach(([name, texture]) => {
      const reward = element("button", "crate-reward-icon");
      reward.type = "button";
      reward.title = name;
      reward.setAttribute("aria-label", `View rewards: ${name}`);
      const icon = element("img", "");
      icon.src = `assets/images/minecraft-items/${texture}`;
      icon.alt = name;
      reward.append(icon);
      reward.addEventListener("click", () => openDetails(crate, reward));
      preview.append(reward);
    });
    body.append(preview);
    const view = element("button", "crate-view-button", "VIEW REWARDS →");
    view.type = "button";
    view.addEventListener("click", () => openDetails(crate, view));
    body.append(view, purchaseControls(crate));
    card.append(artButton, body);
    return card;
  }

  function makeInventory(crate) {
    const section = element("section", "crate-inventory-section");
    section.append(element("h3", "", "Crate inventory"));
    section.append(element("p", "crate-probability", "Each reward has a 10% chance of being received."));
    const visual = element("div", "crate-inventory-visual");
    visual.style.aspectRatio = `${crate.inventory.width} / ${crate.inventory.height}`;
    const image = element("img", "crate-inventory-screenshot");
    image.src = crate.inventory.image;
    image.alt = crate.inventory.alt;
    image.width = crate.inventory.width;
    image.height = crate.inventory.height;
    visual.append(image);
    const itemDetail = element("p", "crate-item-detail", "Select an item to view its name. Stack counts are shown in the original inventory.");
    itemDetail.setAttribute("aria-live", "polite");
    const isOak = crate.theme === "oak";
    const slotStart = isOak ? 24.1 : 25.35;
    const slotWidth = isOak ? 10.32 : 10.08;
    const rowStart = isOak ? 30.7 : 33.2;
    const rowHeight = isOak ? 30.1 : 30.8;
    crate.inventory.hotspots.forEach((spot) => {
      const button = element("button", "crate-hotspot");
      button.type = "button";
      const rewardDetail = `${spot.label} · 10% chance`;
      button.title = rewardDetail;
      button.setAttribute("aria-label", rewardDetail);
      button.dataset.tooltip = spot.label;
      button.style.left = `${slotStart + slotWidth * spot.slot}%`;
      button.style.top = `${rowStart + rowHeight * spot.row}%`;
      button.style.width = `${slotWidth}%`;
      button.style.height = `${rowHeight}%`;
      const showLabel = () => { itemDetail.textContent = rewardDetail; };
      button.addEventListener("pointerenter", showLabel);
      button.addEventListener("focus", showLabel);
      button.addEventListener("click", showLabel);
      visual.append(button);
    });
    section.append(visual, itemDetail);
    return section;
  }

  function openDetails(crate, opener) {
    detailsOpener = opener;
    dialog.dataset.theme = crate.theme;
    const layout = element("div", "crate-detail-layout");
    const overview = element("div", "crate-detail-overview");
    const title = element("h2", "", crate.name);
    title.id = "crate-detail-title";
    overview.append(element("span", "crate-tier", crate.tier), title, element("p", "crate-card-description", crate.description), element("div", "crate-highlight", crate.highlight));
    if (crate.specialHeading === "Special reward") overview.append(element("p", "crate-special", crate.specialReward));
    layout.append(artwork(crate, true), overview);
    detail.replaceChildren(layout, makeInventory(crate), purchaseControls(crate, opener));
    updatePurchaseControls(crate);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-close-crate]").focus();
  }

  dialog.querySelector("[data-close-crate]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    if (!document.querySelector("[data-purchase-dialog]").open) detailsOpener?.focus();
  });

  grid.append(...crates.map(makeCard));
  crates.forEach(async (crate) => {
    updatePurchaseControls(crate);
    availability.set(crate.id, await checkout.hasQr(crate.id));
    updatePurchaseControls(crate);
  });

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-in-view", entry.isIntersecting);
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.12 });
    grid.classList.add("crate-grid--observed");
    grid.querySelectorAll(".crate-card").forEach((card) => observer.observe(card));
  }
})();
