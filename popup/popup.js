const STORAGE_KEY = "fullWordList";
const checkbox = document.getElementById("fullWordList");

async function notifyActiveTab(enabled) {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    return;
  }

  try {
    await browser.tabs.sendMessage(tab.id, {
      type: "setFullWordList",
      enabled,
    });
  } catch {
    // Content script may not be loaded on the current tab.
  }
}

async function init() {
  const result = await browser.storage.sync.get(STORAGE_KEY);
  checkbox.checked = Boolean(result[STORAGE_KEY]);

  checkbox.addEventListener("change", async () => {
    const enabled = checkbox.checked;
    await browser.storage.sync.set({ [STORAGE_KEY]: enabled });
    await notifyActiveTab(enabled);
  });
}

init();
