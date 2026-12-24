/* daili help — the short film on an article (2026-12-22, #1142).
 *
 * A film is a row of screenshots from the real app and the place the finger
 * touched before each one. tool/help-shots.sh --films in the app repo makes
 * them, build.mjs puts the list into the page as JSON (a data block, never
 * run, so the CSP stays as it is). This file lays the pictures over each
 * other and moves the finger. Everything on screen follows from one number,
 * the time t: that is why any step can start at once.
 *
 * The film plays once when it comes into view. Every step of the text is a
 * button that plays its part. With reduced motion nothing moves by itself: a
 * step shows its last picture. Without this file the page keeps its picture.
 */
(function () {
  "use strict";

  var fig = document.querySelector(".help-film");
  var raw = fig && fig.querySelector(".help-film-data");
  var link = fig && fig.querySelector("a.help-shot");
  var list = document.querySelector(".help-article ol.help-steps");
  if (!raw || !link || !list || !window.IntersectionObserver || !Element.prototype.animate) return;
  var data;
  try { data = JSON.parse(raw.textContent); } catch (e) { return; }

  var MOVE = 0.7;    // the finger's way to a button
  var PRESS = 0.14;  // from the touch to the new screen
  var HOLD = 0.7;    // a long press
  var DRAG = 0.8;    // the way of a thing that is dragged
  var CHANGE = 0.34; // the new screen comes in
  var LOOK = 1;      // time to see it
  var LETTERS = 0.3; // between two pictures of a word being typed

  // ---- the times ----------------------------------------------------------
  var touches = [];  // {t, x, y, tap}
  var ends = [];     // when each step is over
  var t0 = 0;
  data.scenes.forEach(function (s, i) {
    var next = data.scenes[i + 1];
    if (s.at) {
      t0 += MOVE;
      var down = s.act !== "point";
      var touch = { t: t0, x: s.at[0], y: s.at[1], tap: down, up: t0 };
      touches.push(touch);
      if (s.act === "press") t0 += HOLD;
      if (s.to) { // it drags: the finger stays down on its way
        t0 += HOLD / 2;
        touch.up = t0;
        t0 += DRAG;
        touches.push({ t: t0, x: s.to[0], y: s.to[1], tap: true, up: t0, way: DRAG });
      }
      touches[touches.length - 1].up = t0;
      if (down) t0 += PRESS;
    }
    s.from = t0;
    t0 += s.act === "type" ? LETTERS : s.file ? CHANGE + LOOK : LOOK;
    if (s.act === "type" && !(next && next.act === "type")) t0 += LOOK / 2;
    t0 += s.hold || 0;
    ends[s.step - 1] = t0;
  });
  var total = t0;

  // ---- the parts ----------------------------------------------------------
  function el(tag, cls, inside) {
    var e = document.createElement(tag);
    e.className = cls;
    if (inside) inside.appendChild(e);
    return e;
  }
  var phone = link.querySelector(".help-phone");
  var still = phone.querySelector("img");
  var stage = el("div", "help-film-stage");
  var screen = el("div", "help-film-phone", stage);
  screen.setAttribute("role", "img");
  screen.setAttribute("aria-label", still.alt);
  screen.appendChild(phone);
  var glass = el("span", "help-film-glass", phone);
  var bar = el("div", "help-film-bar", stage);
  var play = el("button", "help-film-btn help-film-play", bar);
  play.type = "button";
  var dots = el("span", "help-film-dots", bar);
  dots.setAttribute("aria-hidden", "true");
  var full = el("button", "help-film-btn help-film-big", bar);
  full.type = "button";
  full.setAttribute("aria-label", fig.getAttribute("data-full"));
  full.appendChild(link.querySelector(".help-zoom svg"));
  // The film of another language says so (build.mjs: data-note).
  var note = fig.getAttribute("data-note") && el("p", "help-film-note", stage);
  if (note) note.textContent = fig.getAttribute("data-note");
  var say = el("p", "help-film-say");
  say.setAttribute("aria-hidden", "true"); // the same words stand in the steps
  say.setAttribute("data-n", 1);
  el("span", "", say).textContent = list.children[0].textContent;

  var layers = [];
  function picture(s, cls) {
    var im = el("img", cls, glass);
    im.alt = "";
    im.decoding = "async";
    im.style.cssText = "left:" + s.box[0] / data.w * 100 + "%;top:" + s.box[1] / data.h * 100 +
      "%;width:" + s.box[2] / data.w * 100 + "%;height:" + s.box[3] / data.h * 100 + "%";
    im.src = s.file;
    return im;
  }
  var finger;
  function build() {
    data.scenes.forEach(function (s) {
      if (!s.file) return;
      var l = { s: s, whole: s.box[2] === data.w && s.box[3] === data.h, im: picture(s, "help-film-l") };
      if (s.enter === "sheet" && s.sheetTop > 0.02) {
        // The part above the sheet darkens where it is, the sheet slides up.
        l.im.style.clipPath = "inset(0 0 " + (1 - s.sheetTop) * 100 + "% 0)";
        l.sheet = picture(s, "help-film-l");
        l.sheet.style.clipPath = "inset(" + s.sheetTop * 100 + "% 0 0 0)";
      }
      layers.push(l);
    });
    finger = el("i", "help-film-finger", glass);
  }

  var steps = [];
  Array.prototype.slice.call(list.children, 0, ends.length).forEach(function (li, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "help-film-step";
    while (li.firstChild) b.appendChild(li.firstChild);
    var line = el("i", "help-film-line", b);
    li.appendChild(b);
    var d = el("u", "", el("i", "", dots));
    b.addEventListener("click", function () { go(i); });
    steps.push({ b: b, line: line, dot: d });
  });

  // ---- one picture of the film, from the time ------------------------------
  var t = 0, playing = false, step = -1, ready = false, last = 0;
  var calm = window.matchMedia("(prefers-reduced-motion:reduce)");

  function part(from, long) { return Math.min(1, Math.max(0, (t - from) / long)); }
  function soft(x) { return 1 - Math.pow(1 - x, 3); }

  function draw() {
    var i, base = 0;
    // What lies under a whole picture that has come in fully is not drawn.
    for (i = 0; i < layers.length; i++) {
      if (layers[i].whole && t >= layers[i].s.from + CHANGE) base = i;
    }
    for (i = 0; i < layers.length; i++) {
      var l = layers[i], s = l.s, how = s.enter;
      var on = i >= base && (t >= s.from || i === 0);
      l.im.style.visibility = on ? "visible" : "hidden";
      if (l.sheet) l.sheet.style.visibility = on ? "visible" : "hidden";
      if (!on) continue;
      var p = i === 0 || s.act === "type" ? 1 : soft(part(s.from, CHANGE));
      l.im.style.opacity = how === "push" ? 1 : p;
      l.im.style.transform = how === "push" ? "translateX(" + (1 - p) * 100 + "%)" : "none";
      if (l.sheet) l.sheet.style.transform = "translateY(" + (1 - p) * (1 - s.sheetTop) * 100 + "%)";
    }

    // the finger: on its way to the next touch, or resting on the last one
    var a = null, b = null;
    for (i = 0; i < touches.length; i++) {
      if (touches[i].t <= t) a = touches[i];
      else { b = touches[i]; break; }
    }
    var way = b ? 1 - Math.min(1, (b.t - t) / (b.way || MOVE)) : 0;
    way = way * way * (3 - 2 * way);
    var from = a || { x: 0.6, y: 1.06 };
    var x = b && way > 0 ? from.x + (b.x - from.x) * way : from.x;
    var y = b && way > 0 ? from.y + (b.y - from.y) * way : from.y;
    var near = Math.min(a && a.tap ? Math.max(0, t - a.up) : 9, b && b.tap ? b.t - t : 9);
    if (b && b.way && way > 0) near = 0;
    var push = Math.max(0, 1 - near / 0.16);
    // It leaves when it has nothing to do for a while, and comes back in time.
    var rest = Math.min(a ? t - a.up : 9, b ? Math.max(0, b.t - t - MOVE) : 9);
    if (b && way > 0) rest = 0;
    finger.style.left = x * 100 + "%";
    finger.style.top = y * 100 + "%";
    finger.style.opacity = Math.max(0, Math.min(1, 1 - (rest - 0.9) / 0.3));
    finger.style.transform = "translate(-50%,-50%) scale(" + (1 - 0.28 * push) + ")";
    finger.style.setProperty("--ring", push);

    var now = 0;
    while (now < ends.length - 1 && t >= ends[now]) now++;
    var begin = now ? ends[now - 1] : 0;
    var done = Math.min(1, (t - begin) / (ends[now] - begin));
    for (i = 0; i < steps.length; i++) {
      var share = i < now ? 1 : i > now ? 0 : done;
      steps[i].dot.style.transform = "scaleX(" + share + ")";
      steps[i].line.style.transform = "scaleX(" + (i === now ? done : 0) + ")";
    }
    if (now !== step) {
      step = now;
      for (i = 0; i < steps.length; i++) {
        steps[i].b.classList.toggle("is-on", i === now);
        if (i === now) steps[i].b.setAttribute("aria-current", "step");
        else steps[i].b.removeAttribute("aria-current");
      }
      say.setAttribute("data-n", now + 1);
      say.lastChild.textContent = steps[now].b.textContent;
    }
  }

  function face() {
    var word = playing ? "pause" : t >= total ? "again" : "play";
    play.setAttribute("aria-label", fig.getAttribute("data-" + word));
    play.setAttribute("data-face", word);
    // On a phone the "All help topics" button lies over the film's bar: it
    // steps aside while the film plays.
    document.documentElement.classList.toggle("help-film-on", playing);
  }
  function tick(at) {
    if (!playing) return;
    // A tab that slept wakes up where it was, not a minute later.
    t = Math.min(total, t + Math.min(0.1, (at - last) / 1000));
    last = at;
    if (t >= total) playing = false;
    draw();
    if (playing) requestAnimationFrame(tick); else face();
  }
  function run() {
    if (playing || !ready) return;
    playing = true;
    last = performance.now();
    face();
    requestAnimationFrame(tick);
  }
  function stop() { playing = false; face(); }

  var wanted = null; // a step tapped before the pictures were there
  function go(i, own) {
    if (!ready) { wanted = i; load(); return; }
    if (calm.matches) { playing = false; t = ends[i] - 0.001; draw(); face(); }
    else { t = i ? ends[i - 1] : 0; draw(); run(); }
    if (own) return; // nobody tapped: the page stays where it is
    // On a phone the film stands above the steps: bring it back into view.
    var box = stage.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight + 40) {
      fig.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
    }
  }
  play.addEventListener("click", function () {
    if (playing) { stop(); return; }
    if (!ready) { go(0); return; }
    if (t >= total) t = 0;
    run();
  });

  // ---- as tall as the window ----------------------------------------------
  function big() {
    if (stage.parentNode !== fig) { stage.parentNode.close(); return; }
    var d = document.createElement("dialog");
    d.className = "help-full help-film-full";
    d.setAttribute("aria-label", document.querySelector("h1").textContent);
    var x = el("button", "help-x", d);
    x.type = "button";
    x.setAttribute("aria-label", fig.getAttribute("data-close"));
    x.appendChild(document.querySelector("#help-nav-close svg").cloneNode(true));
    // Its room on the page stays, so nothing jumps.
    fig.style.minHeight = fig.offsetHeight + "px";
    d.insertBefore(stage, x);
    d.insertBefore(say, x);
    say.removeAttribute("aria-hidden"); // the steps are behind it now
    fig.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d || x.contains(e.target)) d.close(); });
    d.addEventListener("close", function () {
      say.setAttribute("aria-hidden", "true");
      fig.insertBefore(say, fig.firstChild);
      fig.insertBefore(stage, say.nextSibling);
      fig.style.minHeight = "";
      d.remove();
      full.focus({ preventScroll: true });
    });
    d.showModal();
  }
  full.addEventListener("click", big);
  screen.addEventListener("click", big);

  // ---- start ---------------------------------------------------------------
  fig.insertBefore(say, link);
  fig.replaceChild(stage, link);
  fig.querySelector("figcaption").remove();
  fig.classList.add("is-film");
  face();

  var seen = false, started = false, loading = false;
  function begin() {
    if (!ready || started || !seen && wanted === null) return;
    started = true;
    if (calm.matches) go(wanted || 0, wanted === null);
    else if (wanted) go(wanted);
    else run();
  }
  function load() {
    if (loading) return;
    loading = true;
    build();
    Promise.all(layers.map(function (l) {
      return l.im.decode().catch(function () { if (!l.im.naturalWidth) throw new Error(l.s.file); });
    })).then(function () {
      ready = true;
      still.style.visibility = "hidden";
      draw();
      begin();
    }).catch(function () {
      // A picture is missing: the page's own picture stays, without a film.
      glass.remove(); bar.remove(); say.remove();
      if (note) note.remove();
      steps.forEach(function (s) { s.b.disabled = true; });
    });
  }
  new IntersectionObserver(function (all) {
    if (all[all.length - 1].isIntersecting) load();
  }, { rootMargin: "300px" }).observe(fig);
  var auto = false; // paused by scrolling away, not by the reader
  new IntersectionObserver(function (all) {
    seen = all[all.length - 1].isIntersecting;
    if (seen) { begin(); if (auto) { auto = false; run(); } }
    else if (playing) { auto = true; stop(); }
  }, { threshold: 0.35 }).observe(phone);
})();
