/*
 * Optional backend adapters. Leave endpoint values empty to keep explicit sample placeholders.
 * Configure these values at startup or assign window.OAKSMP_CONFIG before this script runs.
 */
window.OAKSMP_CONFIG = window.OAKSMP_CONFIG || {
  serverStatusEndpoint: "https://api.mcsrvstat.us/3/oaksmp.play-mc.fun",
};
const integrationConfig = window.OAKSMP_CONFIG;

const statusEndpoint = integrationConfig.serverStatusEndpoint;
if (statusEndpoint && document.querySelector("[data-server-status-label]")) {
  let requestPending = false;
  const paintStatus = (payload) => {
    const online = Boolean(payload.online);
    const players = payload.players || {};
    const onlineCount = Number.isFinite(Number(players.online))
      ? Number(players.online)
      : 0;
    const maxCount = Number.isFinite(Number(players.max))
      ? Number(players.max)
      : "—";
    document
      .querySelectorAll("[data-server-status-label]")
      .forEach((node) => (node.textContent = online ? "Online" : "Offline"));
    document
      .querySelectorAll("[data-server-summary]")
      .forEach(
        (node) =>
          (node.textContent = `STATUS ${online ? "ONLINE" : "OFFLINE"}`),
      );
    document
      .querySelectorAll("[data-server-status-compact]")
      .forEach((node) => (node.textContent = online ? "Online" : "Offline"));
    document
      .querySelectorAll("[data-online-count]")
      .forEach((node) => (node.textContent = String(onlineCount)));
    document
      .querySelectorAll("[data-max-count]")
      .forEach((node) => (node.textContent = String(maxCount)));
    document
      .querySelectorAll("[data-server-detail]")
      .forEach(
        (node) =>
          (node.textContent = online
            ? "Players online · live"
            : "Server is offline"),
      );
    document
      .querySelectorAll("[data-server-status-indicator]")
      .forEach((node) => {
        node.classList.remove("is-unavailable");
        node.classList.toggle("is-online", online);
        node.classList.toggle("is-offline", !online);
      });
    document
      .querySelectorAll("[data-players-caption]")
      .forEach((node) => (node.textContent = "Players online"));
  };
  const loadStatus = async () => {
    if (requestPending) return;
    requestPending = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(statusEndpoint, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: controller.signal,
      });
      if (!response.ok)
        throw new Error(`Server status request failed (${response.status})`);
      const payload = await response.json();
      if (typeof payload.online !== "boolean")
        throw new TypeError(
          "Expected boolean `online` in server status payload",
        );
      paintStatus(payload);
    } catch {
      document
        .querySelectorAll("[data-server-status-label]")
        .forEach((node) => (node.textContent = "Unavailable"));
      document
        .querySelectorAll("[data-server-summary]")
        .forEach((node) => (node.textContent = "STATUS UNAVAILABLE"));
      document
        .querySelectorAll("[data-server-detail]")
        .forEach((node) => (node.textContent = "Live status unavailable"));
      document
        .querySelectorAll("[data-server-status-compact]")
        .forEach((node) => (node.textContent = "Unavailable"));
      document
        .querySelectorAll("[data-players-caption]")
        .forEach((node) => (node.textContent = "Players online · unavailable"));
      document
        .querySelectorAll("[data-server-status-indicator]")
        .forEach((node) => {
          node.classList.remove("is-online", "is-offline");
          node.classList.add("is-unavailable");
        });
      document
        .querySelectorAll("[data-online-count]")
        .forEach((node) => (node.textContent = "—"));
      document
        .querySelectorAll("[data-max-count]")
        .forEach((node) => (node.textContent = "—"));
    } finally {
      clearTimeout(timeout);
      requestPending = false;
    }
  };
  loadStatus();
  window.setInterval(loadStatus, 60000);
}
