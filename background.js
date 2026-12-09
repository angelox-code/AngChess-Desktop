(() => {
  const OFFSCREEN_PATH = "offscreen.html";
  const TARGET_BRIDGE = "angchess-offscreen-bridge";
  const TARGET_OFFSCREEN = "angchess-offscreen";
  const TARGET_PANEL = "angchess-panel";

  let creatingOffscreen = null;

  async function ensureOffscreenDocument() {
    const offscreenUrl = chrome.runtime.getURL(OFFSCREEN_PATH);
    if (typeof chrome.runtime.getContexts === "function") {
      const existing = await chrome.runtime.getContexts({
        contextTypes: ["OFFSCREEN_DOCUMENT"],
        documentUrls: [offscreenUrl],
      });
      if (existing && existing.length > 0) return;
    }
    if (!creatingOffscreen) {
      creatingOffscreen = chrome.offscreen
        .createDocument({
          url: OFFSCREEN_PATH,
          reasons: ["WORKERS"],
          justification: "AngChess local engine Web Workers",
        })
        .finally(() => {
          creatingOffscreen = null;
        });
    }
    await creatingOffscreen;
  }

  async function forwardToOffscreen(msg) {
    await ensureOffscreenDocument();
    await chrome.runtime.sendMessage({
      target: TARGET_OFFSCREEN,
      session: msg.session,
      command: msg.command,
    });
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (!msg || msg.target !== TARGET_BRIDGE) return;
    forwardToOffscreen(msg).catch((err) => {
      chrome.runtime
        .sendMessage({
          target: TARGET_PANEL,
          session: msg.session,
          payload: {
            type: "ERROR",
            message: err instanceof Error ? err.message : String(err),
          },
        })
        .catch(() => {});
    });
  });
})();
