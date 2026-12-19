(() => {
  "use strict";
  const kits = [
    {
      id: "diamond",
      tier: "01",
      name: "Diamond Kit",
      shortName: "Diamond Kit",
      price: "₹38",
      numericPrice: 38,
      category: "STARTER LOADOUT",
      description:
        "Reliable diamond equipment for your first long night in the world.",
      tone: "#46d8e3",
      artwork: "assets/images/armory-diamond.webp",
      items: [
        {
          name: "Full Diamond Armor",
          quantity: "SET",
          type: "armor",
          hint: "Full four-piece diamond armor set.",
        },
        {
          name: "Diamond Tools",
          quantity: "5",
          type: "tools",
          hint: "Five diamond tools.",
        },
        {
          name: "Porkchops",
          quantity: "64",
          type: "food",
          hint: "64 porkchops.",
        },
        {
          name: "Golden Apples",
          quantity: "10",
          type: "apple",
          hint: "10 golden apples.",
        },
        { name: "Bow", quantity: "1", type: "tools", hint: "1 regular bow." },
        { name: "Arrows", quantity: "64", type: "arrow", hint: "64 arrows." },
      ],
    },
    {
      id: "enchanted",
      tier: "02",
      name: "Enchanted Diamond Kit",
      shortName: "Enchanted Diamond",
      price: "₹78",
      numericPrice: 78,
      category: "MOST POPULAR",
      description:
        "Enchanted diamond equipment for players ready to push deeper.",
      tone: "#a98aff",
      artwork: "assets/images/armory-enchanted-diamond.webp",
      items: [
        {
          name: "Full Enchanted Diamond Armor",
          quantity: "SET",
          type: "armor",
          hint: "Full enchanted four-piece diamond armor set.",
        },
        {
          name: "Enchanted Diamond Tools",
          quantity: "5",
          type: "tools",
          hint: "Five enchanted diamond tools.",
        },
        {
          name: "Golden Carrots",
          quantity: "64",
          type: "carrot",
          hint: "64 golden carrots.",
        },
        {
          name: "Golden Apples",
          quantity: "32",
          type: "apple",
          hint: "32 golden apples.",
        },
        {
          name: "Totems of Undying",
          quantity: "2",
          type: "totem",
          hint: "2 Totems of Undying.",
        },
        {
          name: "Fully Enchanted Bow",
          quantity: "1",
          type: "tools",
          hint: "1 fully enchanted bow.",
        },
        { name: "Arrows", quantity: "64", type: "arrow", hint: "64 arrows." },
      ],
    },
    {
      id: "netherite",
      tier: "03",
      name: "Netherite Kit",
      shortName: "Netherite Kit",
      price: "₹148",
      numericPrice: 148,
      category: "NETHERITE LOADOUT",
      tone: "#d9975f",
      artwork: "assets/images/armory-netherite.webp",
      description: "The deep-dark upgrade. Built to hold the line.",
      items: [
        {
          name: "Full Netherite Armor",
          quantity: "SET",
          type: "armor",
          hint: "Full four-piece netherite armor set.",
        },
        {
          name: "Netherite Tools",
          quantity: "5",
          type: "tools",
          hint: "Five netherite tools.",
        },
        {
          name: "Golden Carrots",
          quantity: "64",
          type: "carrot",
          hint: "64 golden carrots.",
        },
        {
          name: "Golden Apples",
          quantity: "64",
          type: "apple",
          hint: "64 golden apples.",
        },
        {
          name: "Enchanted Golden Apples",
          quantity: "2",
          type: "enchanted-apple",
          hint: "2 enchanted golden apples.",
        },
        {
          name: "Totems of Undying",
          quantity: "4",
          type: "totem",
          hint: "4 Totems of Undying.",
        },
        {
          name: "Fully Enchanted Trident",
          quantity: "1",
          type: "tools",
          hint: "1 fully enchanted trident.",
        },
        {
          name: "Fully Enchanted Bow",
          quantity: "1",
          type: "tools",
          hint: "1 fully enchanted bow.",
        },
        { name: "Arrows", quantity: "64", type: "arrow", hint: "64 arrows." },
      ],
    },
    {
      id: "ultimate",
      tier: "04",
      name: "Enchanted Netherite Kit",
      shortName: "Enchanted Netherite",
      price: "₹168",
      numericPrice: 168,
      category: "ENCHANTED NETHERITE",
      tone: "#b6e947",
      artwork: "assets/images/armory-ultimate-netherite.webp",
      description:
        "The complete armory. Everything you need to become a legend.",
      items: [
        {
          name: "Full Enchanted Netherite Armor",
          quantity: "SET",
          type: "armor",
          hint: "Full enchanted four-piece netherite armor set.",
        },
        {
          name: "Enchanted Netherite Tools",
          quantity: "5",
          type: "tools",
          hint: "Five enchanted netherite tools.",
        },
        {
          name: "Golden Carrots",
          quantity: "64",
          type: "carrot",
          hint: "64 golden carrots.",
        },
        {
          name: "Golden Apples",
          quantity: "64",
          type: "apple",
          hint: "64 golden apples.",
        },
        {
          name: "Enchanted Golden Apples",
          quantity: "8",
          type: "enchanted-apple",
          hint: "8 enchanted golden apples.",
        },
        {
          name: "Totems of Undying",
          quantity: "6",
          type: "totem",
          hint: "6 Totems of Undying.",
        },
        {
          name: "Fully Enchanted Trident",
          quantity: "1",
          type: "tools",
          hint: "1 fully enchanted trident.",
        },
        {
          name: "Fully Enchanted Netherite Spear",
          quantity: "1",
          type: "tools",
          hint: "1 fully enchanted netherite spear.",
        },
        {
          name: "Fully Enchanted Bow",
          quantity: "1",
          type: "tools",
          hint: "1 fully enchanted bow.",
        },
        { name: "Arrows", quantity: "64", type: "arrow", hint: "64 arrows." },
      ],
    },
  ];

  const page = document.querySelector(".armoury-page-main");
  const choices = [...document.querySelectorAll("[data-kit-select]")];
  const showcase = document.querySelector(".kit-showcase");
  const details = document.querySelector(".kit-details");
  const inventory = document.querySelector("[data-kit-inventory]");
  const modal = document.querySelector(".armory-modal");
  const toast = document.querySelector(".toast");
  const purchaseDialog = document.querySelector("[data-purchase-dialog]");
  const purchaseForm = document.querySelector("[data-purchase-form]");
  const purchaseQr = document.querySelector("[data-purchase-qr]");
  const purchaseQrPlaceholder = document.querySelector("[data-qr-placeholder]");
  const purchaseUsername = document.querySelector("#purchase-username");
  const purchaseEdition = document.querySelector("#purchase-edition");
  const storeConfig = window.OAKSMP_STORE_CONFIG;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let selectedKit = kits.find((kit) => kit.id === "enchanted");
  let lastFocus = null;

  const armorPieces = ["Helmet", "Chestplate", "Leggings", "Boots"];
  const toolPieces = ["Sword", "Pickaxe", "Axe", "Shovel", "Hoe"];
  const categoryMeta = {
    armor: { label: "ARMOR", note: "COMPLETE SET" },
    gear: { label: "WEAPONS & TOOLS", note: "EQUIPPED GEAR" },
    consumables: { label: "CONSUMABLES", note: "STACKS & SUPPLIES" },
  };

  function expandKitContents(kit) {
    const expanded = [];
    kit.items.forEach((item) => {
      const enchanted = /enchanted/i.test(item.name);
      const materialMatch = item.name.match(/diamond|netherite/i);
      const material = materialMatch ? materialMatch[0] : "Gear";
      if (item.type === "armor") {
        armorPieces.forEach((piece) =>
          expanded.push({
            name: `${material} ${piece}`,
            category: "armor",
            icon: piece.toLowerCase(),
            material,
            quantity: "1",
            enchantment: enchanted ? "ENCHANTED" : "",
            hint: `${item.hint} Includes the ${piece.toLowerCase()} slot.`,
          }),
        );
        return;
      }
      if (item.type === "tools" && /\btools\b/i.test(item.name)) {
        toolPieces.forEach((tool) =>
          expanded.push({
            name: `${enchanted ? "Enchanted " : ""}${material} ${tool}`,
            category: "gear",
            icon: tool.toLowerCase(),
            material,
            quantity: "1",
            enchantment: enchanted ? "ENCHANTED" : "",
            hint: `One ${material.toLowerCase()} ${tool.toLowerCase()} from the included five-tool set.`,
          }),
        );
        return;
      }
      let icon = item.type === "food" ? "porkchop" : item.type;
      if (item.type === "tools") {
        const lower = item.name.toLowerCase();
        icon =
          [
            "trident",
            "spear",
            "sword",
            "pickaxe",
            "axe",
            "shovel",
            "hoe",
            "bow",
          ].find((type) => lower.includes(type)) || "sword";
      }
      const gear = item.type === "tools";
      const name = gear
        ? item.name.replace(/^Fully Enchanted\s+/i, "")
        : item.name;
      expanded.push({
        name,
        category: gear ? "gear" : "consumables",
        icon,
        material,
        quantity: item.quantity,
        enchantment: gear && enchanted ? "ENCHANTED" : "",
        hint: item.hint,
      });
    });
    return expanded;
  }

  function itemTexture(item) {
    const material = (item.material || "").toLowerCase();
    const part = item.icon;
    const armorAndTools = [
      "helmet",
      "chestplate",
      "leggings",
      "boots",
      "sword",
      "pickaxe",
      "axe",
      "shovel",
      "hoe",
    ];
    if (armorAndTools.includes(part)) {
      const textureSet =
        material === "diamond"
          ? item.enchantment
            ? "enchanted-diamond"
            : "diamond"
          : item.enchantment
            ? "enchanted-netherite"
            : "netherite";
      return `${textureSet}/${part}`;
    }
    if (item.enchantment && ["trident", "spear", "mace", "bow"].includes(part))
      return `enchanted-weapons/${part}`;
    const files = {
      trident: "trident",
      spear: "netherite_spear",
      bow: "bow",
      mace: "mace",
      carrot: "golden_carrot",
      apple: "golden_apple",
      "enchanted-apple": "golden_apple",
      totem: "totem_of_undying",
      porkchop: "porkchop",
      arrow: "arrow",
    };
    return files[part] || part;
  }

  function makeTextureSprite(item, texture) {
    const sprite = document.createElement("span");
    sprite.className = "item-texture-sprite";
    sprite.append(texture);
    if (item.enchantment) {
      const glint = document.createElement("span");
      glint.className = "inventory-enchant-glint";
      const mask = `url("${texture.getAttribute("src")}")`;
      glint.style.maskImage = mask;
      glint.style.webkitMaskImage = mask;
      sprite.append(glint);
    }
    return sprite;
  }

  function makeItem(item, kit, modalMode = false) {
    const element = document.createElement("article");
    element.className = `inventory-item${modalMode ? " inventory-item-modal" : ""}`;
    element.setAttribute("role", "listitem");
    const accessibleName =
      item.enchantment && !/enchanted/i.test(item.name)
        ? `${item.enchantment} ${item.name}`
        : item.name;
    element.setAttribute(
      "aria-label",
      `${accessibleName}, quantity ${item.quantity}`,
    );
    element.title = item.hint;
    element.dataset.category = item.category;
    element.style.setProperty(
      "--item-color",
      item.category === "armor" || item.category === "gear"
        ? kit.tone
        : item.icon === "totem"
          ? "#d6c27b"
          : item.icon.includes("apple")
            ? "#eaa64a"
            : item.icon === "carrot"
              ? "#e89a48"
              : "#d49d68",
    );
    const icon = document.createElement("span");
    icon.className = "inventory-icon";
    icon.setAttribute("aria-hidden", "true");
    const texture = document.createElement("img");
    texture.src = `assets/images/minecraft-items/${itemTexture(item)}.png`;
    texture.alt = "";
    texture.draggable = false;
    texture.decoding = "async";
    texture.loading = "eager";
    texture.addEventListener(
      "error",
      () => {
        texture.remove();
        icon.classList.add("texture-unavailable");
        const fallback = document.createElement("span");
        fallback.className = "texture-fallback";
        fallback.textContent = "TEXTURE UNAVAILABLE";
        icon.append(fallback);
      },
      { once: true },
    );
    icon.append(makeTextureSprite(item, texture));
    const copy = document.createElement("span");
    copy.className = "item-copy";
    const label = document.createElement("strong");
    label.className = "item-label";
    label.textContent = item.name;
    const meta = document.createElement("small");
    meta.className = "item-type-label";
    meta.textContent =
      item.enchantment ||
      (item.category === "consumables"
        ? "SUPPLY"
        : item.material.toUpperCase());
    copy.append(label, meta);
    const quantity = document.createElement("span");
    quantity.className = "item-quantity";
    quantity.textContent = item.quantity;
    const stack =
      Number(item.quantity) > 1 && !["armor", "gear"].includes(item.category);
    element.append(icon, copy, quantity);
    if (stack) {
      const stackLabel = document.createElement("small");
      stackLabel.className = "item-stack-label";
      stackLabel.textContent = "STACK";
      element.append(stackLabel);
    }
    if (item.enchantment) element.classList.add("is-enchanted");
    return element;
  }

  function renderGroupedInventory(container, kit, modalMode = false) {
    const items = expandKitContents(kit);
    const order = ["armor", "gear", "consumables"];
    const groups = order
      .map((category) => ({
        category,
        items: items.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length);
    const sections = groups.map((group) => {
      const section = document.createElement("section");
      section.className = `inventory-category inventory-category--${group.category}`;
      section.setAttribute("aria-label", categoryMeta[group.category].label);
      const heading = document.createElement("header");
      heading.className = "inventory-category-head";
      const label = document.createElement("span");
      label.className = "inventory-category-name";
      label.textContent = categoryMeta[group.category].label;
      const note = document.createElement("span");
      note.className = "inventory-category-note";
      note.textContent = modalMode
        ? `${String(group.items.length).padStart(2, "0")} SLOTS`
        : categoryMeta[group.category].note;
      heading.append(label, note);
      const list = document.createElement("div");
      list.className = "inventory-category-grid";
      list.setAttribute("role", "list");
      list.setAttribute(
        "aria-label",
        `${categoryMeta[group.category].label} items`,
      );
      list.append(...group.items.map((item) => makeItem(item, kit, modalMode)));
      section.append(heading, list);
      return section;
    });
    container.replaceChildren(...sections);
    return { items, groups };
  }

  function renderInventory(kit) {
    const items = expandKitContents(kit);
    const armor = items.filter((item) => item.category === "armor");
    const gear = items.filter((item) => item.category === "gear");
    const supplies = items.filter((item) => item.category === "consumables");
    const baseTools = kit.items.find(
      (item) => item.type === "tools" && /\btools\b/i.test(item.name),
    );
    const summaries = [
      { label: "ARMOR SET", count: `${armor.length} PIECES`, items: armor },
      {
        label: "WEAPONS & TOOLS",
        count: `${baseTools?.quantity || "5"} ITEMS`,
        items: gear,
      },
      {
        label: "CONSUMABLES",
        count: `${supplies.length} STACKS`,
        items: supplies,
      },
    ];
    const cards = summaries.map((summary, index) => {
      const card = document.createElement("article");
      card.className = `inventory-summary-card inventory-summary-card--${index + 1}`;
      const art = document.createElement("span");
      art.className = "inventory-summary-art";
      art.setAttribute("aria-hidden", "true");
      summary.items.forEach((item) => {
        const image = document.createElement("img");
        image.src = `assets/images/minecraft-items/${itemTexture(item)}.png`;
        image.alt = "";
        image.loading = "eager";
        image.decoding = "async";
        image.draggable = false;
        image.addEventListener("error", () => image.remove(), { once: true });
        art.append(makeTextureSprite(item, image));
      });
      const copy = document.createElement("span");
      copy.className = "inventory-summary-copy";
      const label = document.createElement("strong");
      label.textContent = summary.label;
      const count = document.createElement("small");
      count.textContent = summary.count;
      copy.append(label, count);
      card.append(art, copy);
      return card;
    });
    inventory.replaceChildren(...cards);
    document.querySelector("[data-inventory-count]").textContent =
      "3 CATEGORIES";
  }
  function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  }

  function selectKit(kitId, moveFocus = false) {
    const kit = kits.find((item) => item.id === kitId);
    if (!kit) return;
    selectedKit = kit;
    choices.forEach((button, index) => {
      const active = button.dataset.kitSelect === kit.id;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
      if (active && moveFocus) button.focus();
    });
    page.dataset.skin = kit.id;
    showcase.dataset.skin = kit.id;
    const showcaseArtwork = document.querySelector("[data-showcase-art]");
    showcaseArtwork.src = kit.artwork;
    showcaseArtwork.alt = `${kit.name} Minecraft armor and equipment`;
    details.setAttribute("aria-labelledby", `kit-tab-${kit.tier.slice(-1)}`);
    setText("[data-showcase-tier]", `TIER ${kit.tier}`);
    setText("[data-showcase-category]", kit.category);
    setText("[data-showcase-name]", kit.tier);
    setText("[data-showcase-price]", kit.price);
    setText("[data-detail-tier]", `TIER ${kit.tier} / FIXED LOADOUT`);
    setText("[data-detail-name]", kit.name);
    setText("[data-detail-description]", kit.description);
    setText("[data-detail-price]", kit.price);
    renderInventory(kit);
    document.dispatchEvent(
      new CustomEvent("oaksmp:kit-change", { detail: { kit } }),
    );
    if (window.gsap && !reduceMotion) {
      gsap.fromTo(
        ".kit-details > *",
        { opacity: 0.35, y: 7 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.025,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
      gsap.fromTo(
        ".showcase-caption",
        { opacity: 0.4, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }
  }

  choices.forEach((button, index) => {
    button.addEventListener("click", () => selectKit(button.dataset.kitSelect));
    button.addEventListener("keydown", (event) => {
      let next = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight")
        next = (index + 1) % choices.length;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
        next = (index + choices.length - 1) % choices.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = choices.length - 1;
      else return;
      event.preventDefault();
      selectKit(choices[next].dataset.kitSelect, true);
    });
  });

  function openPreview() {
    lastFocus = document.activeElement;
    setText("[data-preview-title]", selectedKit.name);
    setText("[data-preview-price]", selectedKit.price);
    const grid = document.querySelector("[data-preview-inventory]");
    const { items, groups } = renderGroupedInventory(grid, selectedKit, true);
    setText(
      "[data-preview-summary]",
      `${String(items.length).padStart(2, "0")} SLOTS · ${groups.length} CATEGORIES`,
    );
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    if (window.gsap && !reduceMotion)
      gsap.fromTo(
        ".modal-frame",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
      );
    document.querySelector("[data-close-preview]").focus();
  }

  function closePreview() {
    if (modal.open) modal.close();
    else modal.removeAttribute("open");
    lastFocus?.focus();
  }

  document
    .querySelector("[data-preview-kit]")
    .addEventListener("click", openPreview);
  document
    .querySelector("[data-close-preview]")
    .addEventListener("click", closePreview);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closePreview();
  });
  modal.addEventListener("close", () => lastFocus?.focus());

  let purchaseOpener = null;
  let currentOrderReference = "";
  const manualNote = purchaseDialog.querySelector(".purchase-manual-note");
  const originalManualNote = manualNote.textContent;
  const purchaseSubmit = purchaseForm.querySelector('[type="submit"]');
  const copyUpiButton = purchaseForm.querySelector("[data-copy-upi]");
  function createOrderReference() {
    const year = new Date().getFullYear();
    try {
      const stored = Number(localStorage.getItem("oaksmp-order-sequence") || 0);
      const next =
        (Number.isSafeInteger(stored) && stored >= 0 ? stored : 0) + 1;
      localStorage.setItem("oaksmp-order-sequence", String(next));
      return `OAK-${year}-${String(next).padStart(5, "0")}`;
    } catch (error) {
      return `OAK-${year}-${String(Math.floor(Math.random() * 90000) + 10000)}`;
    }
  }
  function updatePurchaseSummary() {
    document.querySelector("[data-summary-username]").textContent =
      purchaseUsername.value.trim() || "Enter your username above";
    document.querySelector("[data-summary-edition]").textContent =
      purchaseEdition.value === "bedrock" ? "Bedrock Edition" : "Java Edition";
  }
  function showPurchase(product, opener = document.activeElement) {
    const isCrate = product.category === "Crate";
    manualNote.textContent = isCrate
      ? "Your payment will be manually verified by the OAKSMP team. Your purchase is not confirmed until verification is complete."
      : originalManualNote;
    purchaseSubmit.disabled = isCrate;
    copyUpiButton.disabled = isCrate;
    purchaseOpener = opener;
    currentOrderReference = createOrderReference();
    purchaseForm.reset();
    document.querySelector("[data-purchase-name]").textContent = product.name;
    document.querySelector("[data-purchase-category]").textContent =
      product.category;
    document.querySelector("[data-purchase-price]").textContent =
      `₹${product.price}`;
    document.querySelector("[data-purchase-qr-price]").textContent =
      `₹${product.price}`;
    document.querySelector("[data-summary-product]").textContent = product.name;
    document.querySelector("[data-summary-price]").textContent =
      `₹${product.price}`;
    document.querySelector("[data-summary-order]").textContent =
      currentOrderReference;
    document.querySelector("[data-upi-id]").textContent = storeConfig.upiId;
    document.querySelector("[data-discord-status]").textContent = "";
    const productImage = document.querySelector(
      "[data-purchase-product-image]",
    );
    productImage.src = product.image;
    productImage.alt = `${product.name} product image`;
    const qrPath = storeConfig.qrByProduct?.[product.id];
    purchaseQr.hidden = true;
    purchaseQr.removeAttribute("src");
    purchaseQrPlaceholder.hidden = false;
    purchaseQr.onload = () => {
      purchaseQr.hidden = false;
      purchaseQrPlaceholder.hidden = true;
      if (isCrate) {
        purchaseSubmit.disabled = false;
        copyUpiButton.disabled = false;
      }
    };
    purchaseQr.onerror = () => {
      purchaseQr.hidden = true;
      purchaseQrPlaceholder.hidden = false;
      if (isCrate) {
        purchaseSubmit.disabled = true;
        copyUpiButton.disabled = true;
      }
    };
    if (qrPath) purchaseQr.src = qrPath;
    updatePurchaseSummary();
    purchaseDialog.showModal();
    if (typeof window.lucide?.createIcons === "function")
      window.lucide.createIcons();
    if (window.gsap && !reduceMotion)
      gsap.fromTo(
        ".purchase-shell",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
      );
    purchaseUsername.focus();
  }

  // Crates use the same checkout with a dedicated QR and configured price.
  const crateIds = new Set(["epic-crate", "legendary-crate", "oak-crate"]);
  function hasCrateQr(id) {
    const path = storeConfig.qrByProduct?.[id];
    if (!crateIds.has(id) || !path || Object.values(storeConfig.qrByProduct).filter((value) => value === path).length !== 1)
      return Promise.resolve(false);
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = path;
    });
  }
  function validCratePrice(price) {
    return typeof price === "number" && Number.isFinite(price) && price > 0;
  }
  window.OAKSMP_CRATE_CHECKOUT = Object.freeze({
    hasQr: hasCrateQr,
    validPrice: validCratePrice,
    async open(product, opener) {
      if (!validCratePrice(product.price) || !(await hasCrateQr(product.id))) return false;
      showPurchase({ ...product, category: "Crate" }, opener);
      return true;
    },
  });
  async function copyPurchaseText(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (error) {
      const temporary = document.createElement("textarea");
      temporary.value = value;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.append(temporary);
      temporary.select();
      const copied = document.execCommand("copy");
      temporary.remove();
      return copied;
    }
  }
  document
    .querySelector("[data-buy-kit]")
    .addEventListener("click", (event) => {
      showPurchase(
        {
          id: selectedKit.id,
          name: selectedKit.name,
          category: selectedKit.category,
          price: selectedKit.numericPrice,
          image: selectedKit.artwork,
        },
        event.currentTarget,
      );
    });
  document.querySelectorAll("[data-buy-tool]").forEach((button) =>
    button.addEventListener("click", () => {
      const card = button.closest(".tool-product");
      showPurchase(
        {
          id: button.dataset.productId,
          name: button.dataset.buyTool,
          category: card.querySelector(".tool-product-type").textContent.trim(),
          price: Number(button.dataset.toolPrice),
          image: card.querySelector("img").getAttribute("src"),
        },
        button,
      );
    }),
  );
  purchaseUsername.addEventListener("input", updatePurchaseSummary);
  purchaseEdition.addEventListener("change", updatePurchaseSummary);
  document
    .querySelector("[data-copy-upi]")
    .addEventListener("click", async (event) => {
      const button = event.currentTarget;
      const copied = await copyPurchaseText(storeConfig.upiId);
      button.textContent = copied ? "UPI ID COPIED" : "COPY FAILED";
      setTimeout(() => (button.textContent = "COPY UPI ID"), 1800);
    });
  document
    .querySelector("[data-copy-order]")
    .addEventListener("click", async (event) => {
      const button = event.currentTarget;
      const copied = await copyPurchaseText(currentOrderReference);
      button.textContent = copied ? "ORDER ID COPIED" : "COPY FAILED";
      setTimeout(() => (button.textContent = "COPY ORDER ID"), 1800);
    });
  purchaseForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (purchaseSubmit.disabled) return;
    if (!purchaseUsername.value.trim()) {
      purchaseUsername.setCustomValidity("Enter your Minecraft username.");
      purchaseUsername.reportValidity();
      purchaseUsername.setCustomValidity("");
      return;
    }
    if (!purchaseForm.reportValidity()) return;
    updatePurchaseSummary();
    const ticketDetails = [
      "OAKSMP PAYMENT TICKET",
      `Product: ${document.querySelector("[data-summary-product]").textContent}`,
      `Amount paid: ${document.querySelector("[data-summary-price]").textContent}`,
      `Minecraft username: ${purchaseUsername.value.trim()}`,
      `Minecraft edition: ${purchaseEdition.value === "bedrock" ? "Bedrock Edition" : "Java Edition"}`,
      `Order reference ID: ${currentOrderReference}`,
      "Payment screenshot: please attach it to this ticket",
    ].join("\n");
    window.open(storeConfig.discordPaymentUrl, "_blank", "noopener,noreferrer");
    const copied = await copyPurchaseText(ticketDetails);
    document.querySelector("[data-discord-status]").textContent = copied
      ? "Order details copied. Create a Discord ticket, paste the details, and attach your payment screenshot."
      : "Discord opened. Create a ticket and use the order summary shown here with your payment screenshot.";
  });
  document
    .querySelector("[data-close-purchase]")
    .addEventListener("click", () => purchaseDialog.close());
  purchaseDialog.addEventListener("cancel", (event) => event.preventDefault());
  purchaseDialog.addEventListener("close", () => purchaseOpener?.focus());

  const rankOffers = [
    {
      id: "phantom",
      number: "01",
      name: "Phantom",
      prefix: "[PHANTOM]",
      price: "₹228",
      priceValue: 228,
      interval: "Every 4 days",
      money: "₹250K",
      blocks: "10K",
      homes: 5,
      shards: "1.00×–1.50×",
      color: "#45d9e8",
      art: "assets/images/ranks/phantom-rank.png",
      kit: "Enchanted Diamond Kit",
      kitArt: "assets/images/armory-enchanted-diamond.webp",
      perks: [
        "Enchanted Diamond Kit every 4 days",
        "₹250K in-game money",
        "10K claimed blocks",
        "1.00×–1.50× shard claim speed",
      ],
      items: [
        "Full Enchanted Diamond Armor",
        "5 Enchanted Diamond Tools",
        "64 Golden Carrots",
        "32 Golden Apples",
        "2 Totems of Undying",
        "Fully Enchanted Bow",
        "64 Arrows",
      ],
    },
    {
      id: "guardian",
      number: "02",
      name: "Guardian",
      prefix: "[GUARDIAN]",
      price: "₹288",
      priceValue: 288,
      interval: "Every 6 days",
      money: "₹500K",
      blocks: "20K",
      homes: 8,
      shards: "1.00×–2.00×",
      color: "#ffc83d",
      art: "assets/images/ranks/guardian-rank.png",
      kit: "Enchanted Netherite Kit",
      kitArt: "assets/images/armory-ultimate-netherite.webp",
      perks: [
        "Enchanted Netherite Kit every 6 days",
        "₹500K in-game money",
        "20K claimed blocks",
        "1.00×–2.00× shard claim speed",
      ],
      items: [
        "Full Enchanted Netherite Armor",
        "5 Enchanted Netherite Tools",
        "64 Golden Carrots",
        "64 Golden Apples",
        "8 Enchanted Golden Apples",
        "6 Totems of Undying",
        "Fully Enchanted Trident",
        "Fully Enchanted Netherite Spear",
        "Fully Enchanted Bow",
        "64 Arrows",
      ],
    },
    {
      id: "overlord",
      number: "03",
      name: "Overlord",
      prefix: "[OVERLORD]",
      price: "₹308",
      priceValue: 308,
      interval: "Every 8 days",
      money: "₹1M",
      blocks: "50K",
      homes: 12,
      shards: "1.00×–3.00×",
      color: "#b66aff",
      art: "assets/images/ranks/overlord-rank-mace.png",
      kit: "Overload Kit",
      kitArt: "assets/images/overload-kit.png",
      perks: [
        "Overload Kit every 8 days",
        "₹1M in-game money",
        "50K claimed blocks",
        "1.00×–3.00× shard claim speed",
      ],
      items: [
        "Full Enchanted Netherite Armor",
        "5 Enchanted Netherite Tools",
        "64 Golden Carrots",
        "64 Golden Apples",
        "8 Enchanted Golden Apples",
        "6 Totems of Undying",
        "Fully Enchanted Trident",
        "Fully Enchanted Netherite Spear",
        "Fully Enchanted Mace",
        "Fully Enchanted Bow",
        "64 Arrows",
      ],
    },
  ];
  const rankGrid = document.querySelector("[data-rank-grid]");
  const comparisonBody = document.querySelector("[data-rank-comparison]");
  const rankDetailsDialog = document.querySelector(".rank-detail-dialog");
  let activeRank = null,
    rankLastFocus = null;
  if (rankGrid) {
    rankGrid.innerHTML = rankOffers
      .map(
        (rank) =>
          `<article class="premium-rank-card" data-rank="${rank.id}" style="--rank-color:${rank.color}"><img class="premium-rank-art" src="${rank.art}" alt="${rank.name} rank promotional artwork" loading="lazy" decoding="async"><div class="premium-rank-topline"><span>RANK ${rank.number}</span><span>OAKSMP / CROSSPLAY</span></div><h3>${rank.name}</h3><span class="rank-prefix">${rank.prefix} YourName</span><ul class="premium-rank-perks">${rank.perks.map((perk) => `<li>${perk}</li>`).join("")}<li>Set up to ${rank.homes} homes</li></ul><div class="premium-rank-price">${rank.price}</div><div class="premium-rank-actions"><button type="button" data-open-rank-details="${rank.id}">View details</button><button class="rank-buy-button" type="button" data-open-rank-buy="${rank.id}">BUY NOW</button></div></article>`,
      )
      .join("");
    comparisonBody.innerHTML = [
      ["Rank price", ...rankOffers.map((r) => r.price)],
      ["Kit reward interval", ...rankOffers.map((r) => r.interval)],
      ["In-game money", ...rankOffers.map((r) => r.money)],
      ["Claimed blocks", ...rankOffers.map((r) => r.blocks)],
      ["Set homes (normal members: 3)", ...rankOffers.map((r) => r.homes)],
      ["Shard claim speed", ...rankOffers.map((r) => r.shards)],
      ["Username prefix", ...rankOffers.map((r) => r.prefix)],
    ]
      .map(
        (row) =>
          `<tr><th scope="row">${row[0]}</th>${row
            .slice(1)
            .map((value) => `<td>${value}</td>`)
            .join("")}</tr>`,
      )
      .join("");
    rankGrid.addEventListener("click", (event) => {
      const detailsButton = event.target.closest("[data-open-rank-details]");
      const buyButton = event.target.closest("[data-open-rank-buy]");
      const rank = rankOffers.find(
        (item) =>
          item.id ===
          (detailsButton?.dataset.openRankDetails ||
            buyButton?.dataset.openRankBuy),
      );
      if (!rank) return;
      activeRank = rank;
      rankLastFocus = event.target;
      if (detailsButton) {
        const content = rankDetailsDialog.querySelector(
          "[data-rank-detail-content]",
        );
        content.innerHTML = `<img class="rank-detail-art" src="${rank.art}" alt="${rank.name} rank promotional artwork"><section class="rank-detail-info" data-rank="${rank.id}"><span class="armory-kicker">RANK ${rank.number} / PREMIUM PRIVILEGES</span><h2 id="rank-detail-title">${rank.name}</h2><span class="rank-detail-prefix">${rank.prefix} YourName</span><ul class="rank-detail-benefits">${rank.perks.map((perk) => `<li>${perk}</li>`).join("")}<li>Set up to ${rank.homes} homes</li></ul><div class="rank-kit-block"><h3>Included kit · ${rank.interval}</h3><div class="rank-kit-preview"><img src="${rank.kitArt}" alt="${rank.kit} artwork"><div><h4>${rank.kit}</h4><ul>${rank.items.map((item) => `<li>${item}</li>`).join("")}</ul></div></div></div><div class="rank-detail-footer"><strong>${rank.price} · ONE-TIME</strong><button type="button" data-detail-buy="${rank.id}">BUY NOW ↗</button></div></section>`;
        content
          .querySelector("[data-detail-buy]")
          .addEventListener("click", () => openRankPurchase(rank));
        rankDetailsDialog.showModal();
        if (window.gsap && !reduceMotion)
          gsap.fromTo(
            content,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
          );
      } else openRankPurchase(rank);
    });
    if (window.gsap && !reduceMotion)
      gsap.fromTo(
        ".premium-rank-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          delay: 0.12,
        },
      );
  }
  function openRankPurchase(rank) {
    activeRank = rank;
    if (rankDetailsDialog.open) rankDetailsDialog.close();
    showPurchase(
      {
        id: rank.id,
        name: `${rank.name} Rank`,
        category: "Premium Rank",
        price: rank.priceValue,
        image: rank.art,
      },
      rankLastFocus || document.activeElement,
    );
  }
  document.querySelector("[data-close-rank]").addEventListener("click", () => {
    rankDetailsDialog.close();
    rankLastFocus?.focus();
  });
  rankDetailsDialog.addEventListener("click", (event) => {
    if (event.target === rankDetailsDialog) rankDetailsDialog.close();
  });
  rankDetailsDialog.addEventListener("close", () => rankLastFocus?.focus());

  if (typeof window.lucide?.createIcons === "function")
    window.lucide.createIcons();
  const requestedKit = new URLSearchParams(window.location.search).get("kit");
  selectKit(
    kits.some((kit) => kit.id === requestedKit) ? requestedKit : "enchanted",
  );

  if (window.gsap && !reduceMotion) {
    gsap.fromTo(
      ".armory-intro > *",
      { opacity: 0, y: 17 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: "power2.out" },
    );
    gsap.fromTo(
      ".kit-selector,.kit-showcase,.kit-details",
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.18,
        ease: "power2.out",
      },
    );
  }

  import("./store-scene.js")
    .then(({ createArmoryScene }) => {
      const scene = createArmoryScene(
        document.querySelector(".showcase-canvas"),
        selectedKit.id,
      );
      if (!scene) return;
      document.body.classList.add("three-ready");
      document.querySelector(".showcase-loading")?.remove();
    })
    .catch(() => {
      const loading = document.querySelector(".showcase-loading");
      if (loading) loading.textContent = "3D PREVIEW UNAVAILABLE";
    });
})();
