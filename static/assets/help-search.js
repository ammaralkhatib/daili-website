/* daili help — search as you type, the index on a phone, the big picture, and
 * the anonymous Help counts.
 *
 * No inline script: on /help/ the search data is already in the page as
 * <script type="application/json" id="help-index">, which the browser never
 * executes. The other pages name a file with the same data (data-index on the
 * field) that is loaded when somebody first goes to the search. Both leave the
 * CSP exactly as it is.
 *
 * Every word typed has to appear somewhere in an article's title, summary,
 * keywords, topic or text. In the languages written without spaces between
 * words (ja, ko, zh-Hans, zh-Hant, th: help-lib.mjs CHAR_LOCALES) there are no
 * words to split on, so there the whole query, spaces dropped, may also match
 * anywhere in the text with its spaces dropped. Accents never matter. When
 * nothing is found, the words are cut short and tried once more (elsewhere,
 * not in those five). Results
 * are built with textContent, never innerHTML. Without this file the page
 * still lists every topic.
 *
 * The page's words are all in the page already; this file has none of its
 * own. The help locale is the page's <html lang> — a help page only exists in
 * the locales that have a help center.
 *
 * The counts (privacy policy, section 2): "Was this helpful?" on an article,
 * and a search that finds nothing. Each is one POST to our own api with the
 * event and its help locale, nothing else: no cookie (credentials: "omit"), no
 * id, no app_version. Fire and forget: never an error shown, never a retry. */
(function () {
  "use strict";

  // build.mjs puts the real endpoint here (or HELP_EVENTS_URL, for a local
  // test build — check-build refuses to pass anything but the real one).
  var EVENTS_URL = "__HELP_EVENTS_URL__";

  var LOCALE = document.documentElement.getAttribute("lang") || "en";
  var NO_SPACES = ["ja", "ko", "zh-Hans", "zh-Hant", "th"].indexOf(LOCALE) >= 0;

  function send(ev) {
    ev.source = "web";
    ev.platform = "web";
    ev.locale = LOCALE;
    try {
      fetch(EVENTS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ events: [ev] }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true
      }).catch(function () {});
    } catch (e) { /* no fetch: nothing is sent, nothing breaks */ }
  }

  // ---- "Was this helpful?" on an article ----------------------------------
  (function () {
    var box = document.getElementById("help-helpful");
    if (!box) return;
    var id = box.getAttribute("data-article");
    var key = "daili-help-helpful:" + id;
    var thanks = document.getElementById("help-helpful-thanks");
    var buttons = box.querySelectorAll("button[data-value]");

    function done() {
      for (var i = 0; i < buttons.length; i++) buttons[i].disabled = true;
      thanks.hidden = false;
    }

    var answered = false;
    try { answered = localStorage.getItem(key) !== null; } catch (e) { /* no storage: this page view only */ }
    if (answered) done();

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        if (this.disabled) return;
        var value = Number(this.getAttribute("data-value"));
        done();
        try { localStorage.setItem(key, String(value)); } catch (e) { /* see above */ }
        send({ kind: "helpful", subject: id, value: value });
      });
    }
    box.hidden = false;
  })();

  // ---- ?country=AT on an article: that country's line first ---------------
  // The support article lists one line per country, each step starting with
  // the country's name in bold, written exactly as Intl.DisplayNames names the
  // region in the page's language ("**Austria**", "**Österreich**"). The app
  // adds its phone's region (?country=AT); the step whose bold lead names it
  // (in the page language or in English) moves to the top. Nothing else
  // changes, and without a match or without Intl.DisplayNames the page stays
  // as written.
  (function () {
    if (typeof location === "undefined" || !document.querySelectorAll) return;
    var m = /[?&]country=([A-Za-z]{2})(?:&|$)/.exec(location.search || "");
    if (!m || typeof Intl === "undefined" || !Intl.DisplayNames) return;
    var code = m[1].toUpperCase();
    var names = [];
    try {
      names.push(new Intl.DisplayNames([LOCALE], { type: "region" }).of(code));
      names.push(new Intl.DisplayNames(["en"], { type: "region" }).of(code));
    } catch (e) { return; }
    names = names.filter(function (n) { return n && n !== code; }).map(function (n) { return n.trim().toLowerCase(); });
    if (!names.length) return;
    var lists = document.querySelectorAll(".help-article ol.help-steps");
    for (var i = 0; i < lists.length; i++) {
      var items = lists[i].children;
      for (var j = 1; j < items.length; j++) {
        var lead = items[j].firstElementChild;
        if (!lead || lead.tagName !== "STRONG" || items[j].firstChild !== lead) continue;
        if (names.indexOf(lead.textContent.trim().toLowerCase()) >= 0) {
          lists[i].insertBefore(items[j], items[0]);
          return;
        }
      }
    }
  })();

  // ---- the index: open article in view; a sheet on a phone ----------------
  (function () {
    var nav = document.getElementById("help-nav");
    var open = document.getElementById("help-open");
    var close = document.getElementById("help-nav-close");
    var tree = document.getElementById("help-tree");
    if (!nav || !open || !close || !tree) return;

    function showCurrent() {
      var on = tree.querySelector("[aria-current]") || tree.querySelector("details[open]");
      if (!on) return;
      var box = tree.getBoundingClientRect();
      var at = on.getBoundingClientRect();
      if (at.top < box.top || at.bottom > box.bottom) tree.scrollTop += at.top - box.top - box.height / 3;
    }

    // While the sheet is up nothing behind it can be reached.
    var behind = document.querySelectorAll("header, main, footer, #help-open");
    function set(up) {
      if (up === nav.classList.contains("is-up")) return;
      nav.classList.toggle("is-up", up);
      document.documentElement.classList.toggle("help-sheet-open", up);
      open.setAttribute("aria-expanded", up ? "true" : "false");
      for (var i = 0; i < behind.length; i++) behind[i].inert = up;
      if (up) { showCurrent(); close.focus(); } else open.focus();
    }
    // It starts below the screen: without this it slid out of view at every load.
    nav.style.transition = "none";
    nav.classList.add("is-sheet");
    nav.getBoundingClientRect();
    nav.style.transition = "";
    open.hidden = false;
    showCurrent();
    open.addEventListener("click", function (e) { e.stopPropagation(); set(true); });
    close.addEventListener("click", function () { set(false); });
    document.addEventListener("click", function (e) { if (!nav.contains(e.target)) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    // Wider than a phone the index stands on the page again.
    window.matchMedia("(max-width:700px)").addEventListener("change", function () { set(false); });
  })();

  // ---- a picture in full height -------------------------------------------
  (function () {
    if (!document.querySelectorAll || typeof HTMLDialogElement === "undefined") return;
    var shots = document.querySelectorAll("a.help-shot");
    function show(e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // a new tab, as asked
      e.preventDefault();
      var a = e.currentTarget;
      var d = document.createElement("dialog");
      d.className = "help-full";
      d.setAttribute("aria-label", a.querySelector("img").alt);
      var x = document.createElement("button");
      x.type = "button";
      x.className = "help-x";
      x.setAttribute("aria-label", a.getAttribute("data-close"));
      x.appendChild(document.querySelector("#help-nav-close svg").cloneNode(true));
      d.appendChild(a.querySelector(".help-phone, .help-crop").cloneNode(true));
      d.appendChild(x);
      a.parentNode.appendChild(d); // inside the figure, so it has the topic's colour
      d.addEventListener("click", function () { d.close(); });
      d.addEventListener("close", function () { d.remove(); a.focus({ preventScroll: true }); });
      d.showModal();
    }
    for (var i = 0; i < shots.length; i++) shots[i].addEventListener("click", show);
  })();

  // ---- search -------------------------------------------------------------
  var input = document.getElementById("help-q");
  var data = document.getElementById("help-index");
  var box = document.getElementById("help-results");
  var list = document.getElementById("help-results-list");
  var none = document.getElementById("help-none");
  // On /help/ the topics stay under the results; in the index they make room.
  var tree = document.getElementById("help-tree");
  if (!input || !box || !list || !none) return;

  var items = null;

  var norm = function (s) {
    s = String(s).toLowerCase();
    return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s;
  };
  var squash = function (s) { return s.replace(/\s+/g, ""); };
  function take(all) {
    all.forEach(function (it) {
      it.title_ = norm(it.title);
      it.hay = norm([it.title, it.summary, it.keywords, it.topic, it.text].join(" "));
      if (NO_SPACES) it.hay_ = squash(it.hay);
    });
    items = all;
  }
  if (data) {
    try { take(JSON.parse(data.textContent)); } catch (e) { return; }
  }
  var loading = false;
  function load() {
    if (items || loading) return;
    loading = true;
    var s = document.createElement("script");
    s.src = input.getAttribute("data-index");
    s.onload = function () { take(window.dailiHelpIndex); search(); };
    s.onerror = function () { loading = false; s.remove(); }; // the next letter tries again
    document.head.appendChild(s);
  }

  var chevron = '<svg class="help-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function row(it) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.className = "help-row";
    a.href = it.url;
    var span = document.createElement("span");
    var b = document.createElement("b");
    b.textContent = it.title;
    var small = document.createElement("small");
    small.textContent = it.topic + " · " + it.summary;
    span.appendChild(b);
    span.appendChild(small);
    a.appendChild(span);
    // A constant string from this file, not data — the one place markup is set.
    a.insertAdjacentHTML("beforeend", chevron);
    li.appendChild(a);
    return li;
  }

  // A search of 3+ characters that found nothing is counted once the person
  // stops typing for 2 seconds or leaves the field, once per text per page view.
  var missTimer = null;
  var missText = null;
  var missSent = {};
  function sendMiss() {
    clearTimeout(missTimer);
    missTimer = null;
    if (missText === null || missSent[missText]) return;
    missSent[missText] = true;
    send({ kind: "search_miss", subject: missText });
    missText = null;
  }

  // Every word has to appear; a match in the title first, then the page's own order.
  function find(words) {
    var whole = squash(words.join(""));
    var hits = items.filter(function (it) {
      if (NO_SPACES && it.hay_.indexOf(whole) >= 0) return true;
      return words.every(function (w) { return it.hay.indexOf(w) >= 0; });
    });
    var inTitle = function (it) {
      if (NO_SPACES && squash(it.title_).indexOf(whole) >= 0) return true;
      return words.some(function (w) { return it.title_.indexOf(w) >= 0; });
    };
    hits.sort(function (x, y) {
      var tx = inTitle(x) ? 0 : 1;
      var ty = inTitle(y) ? 0 : 1;
      return tx - ty || items.indexOf(x) - items.indexOf(y);
    });
    return hits;
  }

  // Found nothing: once more with the longer words cut short, so "pricing"
  // finds "price" and "invites" finds "invite". A word of 5 or more characters
  // keeps its first max(4, length − 3); shorter words stay. The app's search
  // uses the same rule. Not where words are written without spaces.
  function cut(w) {
    return w.length >= 5 ? w.slice(0, Math.max(4, w.length - 3)) : w;
  }

  function search() {
    var words = norm(input.value).split(/\s+/).filter(Boolean);
    list.textContent = "";
    clearTimeout(missTimer);
    missText = null;
    if (!items) { load(); return; }
    box.hidden = !words.length;
    if (tree && !data) tree.hidden = words.length > 0;
    if (!words.length) return;
    var hits = find(words);
    if (!hits.length && !NO_SPACES) hits = find(words.map(cut));
    hits.forEach(function (it) { list.appendChild(row(it)); });
    none.hidden = hits.length > 0;

    var typed = input.value.trim();
    if (!hits.length && typed.length >= 3 && !missSent[typed]) {
      missText = typed;
      missTimer = setTimeout(sendMiss, 2000);
    }
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", search);
  input.addEventListener("blur", sendMiss);
  // A query left in the field by the back button runs again.
  if (input.value) search();
})();
