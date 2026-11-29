/**
 * win simulator - application bootstrap.
 *
 * Load order (see index.html):
 *   1. 7.css
 *   2. vendor/winbox
 *   3. js/compat.js   (patches WinBox with the 7.css window chrome)
 *   4. js/main.js     (this file)
 *
 * Window content lives in html/*.html so it gets syntax highlighting while
 * being edited. It is fetched at runtime, which means the page has to be
 * served over http (local server or the deployed site) - browsers block
 * fetch() on file:// pages.
 */

/**
 * Open a window.
 *
 * @param {string}          content - HTML for the window body
 * @param {number}          wid     - width in px
 * @param {number}          hei     - height in px
 * @param {string}          title   - title bar text
 * @param {number|string}   [x]     - initial x: px, "center", "right" or "50%"
 * @param {number|string}   [y]     - initial y: px, "center", "bottom" or "50%"
 */
function openWindow(content, wid, hei, title, x = "center", y = "center") {
  new WinBox({
    title: title,
    width: wid,
    height: hei,
    x: x,
    y: y,
    class: ["no-full"],
    html: content
  });
}

/**
 * Load a window's markup from html/<name>.html.
 *
 * @returns {Promise<string|null>} the HTML, or null if it could not be loaded
 */
async function loadWindowHtml(name) {
  try {
    const res = await fetch(`html/${name}.html`);
    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }
    return await res.text();
  } catch (err) {
    console.error(`could not load html/${name}.html`, err);
    return null;
  }
}

/* ---------------------------------------------------------- */
/* Tabs                                                        */
/* ---------------------------------------------------------- */

/** Show the panel a tab points at and mark the tab selected. */
function selectTab(e, tab) {
  e.preventDefault();

  const tabList = tab.closest("[role='tablist']");
  if (!tabList) return;

  const container = tabList.parentElement;
  const targetId = tab.getAttribute("aria-controls");

  tabList.querySelectorAll("[role='tab']").forEach((btn) => {
    btn.setAttribute("aria-selected", btn === tab ? "true" : "false");
  });
  tab.focus();

  container.querySelectorAll("[role='tabpanel']").forEach((panel) => {
    panel.setAttribute("hidden", "");
  });

  const panel = container.querySelector(`[role='tabpanel']#${targetId}`);
  if (panel) panel.removeAttribute("hidden");
}

/** Wire up every tab on the page, including ones opened later in windows. */
function initTabs() {
  const onTabEvent = (e) => {
    if (!(e.target instanceof Element)) return;
    const tab = e.target.closest("[role='tab']");
    if (!tab || tab.disabled) return;
    selectTab(e, tab);
  };

  document.addEventListener("mousedown", onTabEvent);
  document.addEventListener("focus", onTabEvent, true);
}

/* ---------------------------------------------------------- */
/* Boot                                                        */
/* ---------------------------------------------------------- */

async function init() {
  initTabs();

  const [settings, welcome] = await Promise.all([
    loadWindowHtml("settings"),
    loadWindowHtml("welcome")
  ]);

  if (settings === null && welcome === null) {
    openWindow(
      `<p>Could not load the window content from <code>html/</code>.</p>
       <p>This page has to be served over http - open it through a local
       server (VS Code's Live Server works) instead of a <code>file://</code>
       path.</p>`,
      420,
      180,
      "win simulator"
    );
    return;
  }

  if (settings !== null) {
    openWindow(settings, 400, 400, "Settings");
  }
  if (welcome !== null) {
    openWindow(welcome, 400, 400, "Welcome!");
  }
}

window.addEventListener("load", init);
