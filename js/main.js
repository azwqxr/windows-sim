/**
 * win simulator - application bootstrap.
 *
 * Everything the page does at runtime lives here: opening WinBox windows
 * and the content of the windows that pop up on load.
 *
 * Load order (see index.html):
 *   1. 7.css
 *   2. vendor/winbox
 *   3. js/compat.js   (patches WinBox with the 7.css window chrome)
 *   4. js/main.js     (this file)
 */

/**
 * Open a window centred on the screen.
 *
 * @param {string} content - HTML to put inside the window body
 * @param {number} wid     - width in px
 * @param {number} hei     - height in px
 * @param {string} title   - title bar text
 */
function openWindow(content, wid, hei, title) {
  new WinBox({
    title: title,
    width: wid,
    height: hei,
    x: "center",
    y: "center",
    class: ["no-full"],
    html: content
  });
}

/* ---------------------------------------------------------- */
/* Window content                                             */
/* ---------------------------------------------------------- */

const SETTINGS_HTML = `
<section class="tabs">
  <menu role="tablist" aria-label="Sample Tabs">
    <button role="tab" aria-controls="tab-A" aria-selected="true">Theme</button>
    <button role="tab" aria-controls="tab-B">Example</button>
    <button role="tab" aria-controls="tab-C">More instruction</button>
    <button role="tab" aria-controls="tab-D" disabled>Disabled Tab</button>
  </menu>

  <article role="tabpanel" id="tab-A">
    <h3>Themes</h3>
    <p>
      more settings coming later
      only aero rn
    </p>
    <p>
      <input type="checkbox" id="aerocheck">
      <label for="aerocheck">aero</label>
    </p>
  </article>

  <article role="tabpanel" id="tab-B" hidden>
    <h3>More...</h3>
    <p>This tab contains a GroupBox</p>
    <fieldset>
      <legend>Today's mood</legend>
      <div>
        <input id="radio25" type="radio" name="fieldset-example2">
        <label for="radio25">Claire Saffitz</label>
      </div>
      <div>
        <input id="radio26" type="radio" name="fieldset-example2">
        <label for="radio26">Brad Leone</label>
      </div>
      <div>
        <input id="radio27" type="radio" name="fieldset-example2">
        <label for="radio27">Chris Morocco</label>
      </div>
      <div>
        <input id="radio28" type="radio" name="fieldset-example2">
        <label for="radio28">Carla Lalli Music</label>
      </div>
    </fieldset>
  </article>

  <article role="tabpanel" id="tab-C" hidden>
    <h3>Disabling tabs</h3>
    <p>Simply add a <code>disabled</code> attribute on the tab.</p>
    <h3>Justified tabs</h3>
    <p>Add the <code>justified</code> class to the <code>tablist</code> menu to make the tabs, well, justified.</p>
  </article>

  <article role="tabpanel" id="tab-D" hidden>
    <h3>Disabled Tab</h3>
    <p>This tab is disabled, so you should not be able to read this.</p>
  </article>
</section>`;

/* The progress bar keeps its "1%" width - the real number was never wired up. */
const WELCOME_HTML = `
<div class="has-scrollbar" style="width: 300px; height: 150px; overflow: auto">
  <p>total completion progress of the project:</p>
  <div role="progressbar" class="marquee"></div>

  <p>contributors:</p>
  <ul>
    <li>azwqxr</li>
    <li>jimhasaburger (mint)</li>
  </ul>

  <p>send this webstite to your friends:</p>
  <p><a href="https://azwqxr.github.io/windows-sim">azwqxr.github.io/windows-sim</a></p>

  <p>check out mint's website:</p>
  <p><a href="https://jimhasaburger.com">jimhasaburger.com</a></p>
</div>`;

/* ---------------------------------------------------------- */
/* Boot                                                       */
/* ---------------------------------------------------------- */

function init() {
  openWindow(SETTINGS_HTML, 400, 400, "Settings");
  openWindow(WELCOME_HTML, 400, 400, "Welcome!");
}

window.addEventListener("load", init);
