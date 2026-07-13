const STYLE_ID = "geobingo-full-list";
const STORAGE_KEY = "fullWordList";

const FULL_LIST_CSS = `
html[data-geobingo-full-list] ul.menu ul.overflow-auto.max-h-96 {
  max-height: none !important;
  overflow: visible !important;
}

html[data-geobingo-full-list] ul.menu {
  max-height: none !important;
}
`;

let enabled = false;

function injectStyle() {
  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = FULL_LIST_CSS;
  document.head.appendChild(style);
}

function removeStyle() {
  document.getElementById(STYLE_ID)?.remove();
}

function applyState(isEnabled) {
  enabled = isEnabled;

  if (enabled) {
    document.documentElement.dataset.geobingoFullList = "true";
    injectStyle();
  } else {
    delete document.documentElement.dataset.geobingoFullList;
    removeStyle();
  }
}

function findWordList() {
  const titles = document.querySelectorAll("li.menu-title");

  for (const title of titles) {
    if (title.textContent.trim().toLowerCase() === "words") {
      const list = title.parentElement?.querySelector("ul.overflow-auto");
      if (list) {
        return list;
      }
    }
  }

  return document.querySelector("ul.menu ul.overflow-auto.max-h-96");
}

function ensureWordListExpanded() {
  if (!enabled) {
    return;
  }

  const list = findWordList();
  if (!list) {
    return;
  }

  list.style.maxHeight = "none";
  list.style.overflow = "visible";
}

async function init() {
  const result = await browser.storage.sync.get(STORAGE_KEY);
  applyState(Boolean(result[STORAGE_KEY]));
  ensureWordListExpanded();

  const observer = new MutationObserver(() => {
    ensureWordListExpanded();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "style"],
  });
}

browser.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync" || !(STORAGE_KEY in changes)) {
    return;
  }

  applyState(Boolean(changes[STORAGE_KEY].newValue));
  ensureWordListExpanded();
});

browser.runtime.onMessage.addListener((message) => {
  if (message?.type === "setFullWordList") {
    applyState(Boolean(message.enabled));
    ensureWordListExpanded();
    return Promise.resolve({ ok: true });
  }

  if (message?.type === "getFullWordList") {
    return Promise.resolve({ enabled });
  }
});

init();
