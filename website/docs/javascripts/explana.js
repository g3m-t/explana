/* The opening that follows the scroll, the choices between pictures, the copy button and the menu. No libraries, nothing from outside. */
(function () {
  "use strict";
  var calm = matchMedia("(prefers-reduced-motion: reduce)");

  /* --- menu of narrow screens --- */
  var menu = document.querySelector(".ex-menu"), drawer = document.getElementById("ex-drawer");
  function fold(open) { drawer.hidden = !open; menu.setAttribute("aria-expanded", open); }
  menu.addEventListener("click", function () { fold(drawer.hidden); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !drawer.hidden) { fold(false); menu.focus(); } });

  /* --- choices --- */
  document.querySelectorAll("[data-swap]").forEach(function (box) {
    var buttons = box.querySelectorAll("[data-show]"), touched = false;
    function show(key) {
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.show === key); });
      box.querySelectorAll("[data-layer]").forEach(function (l) { l.hidden = l.dataset.layer !== key; });
      box.querySelectorAll("[data-for]").forEach(function (l) { l.hidden = l.dataset.for !== key; });
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { touched = true; show(b.dataset.show); }); });
    /* once, when the picture is well in sight, the comparison plays by itself */
    if (box.dataset.reveal && !calm.matches && "IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) return;
        seen.disconnect();
        var next = box.querySelector('[data-layer="' + box.dataset.reveal + '"] img');
        next.loading = "eager";
        (next.decode ? next.decode() : Promise.resolve()).catch(function () {}).then(function () {
          setTimeout(function () { if (!touched) show(box.dataset.reveal); }, 1400);
        });
      }, { threshold: 0.9 });
      seen.observe(box.querySelector(".stack"));
    }
  });

  /* --- copy --- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var pre = document.getElementById(b.dataset.copy);
      function done(ok) { b.textContent = ok ? "Copied" : "Press Ctrl+C"; setTimeout(function () { b.textContent = "Copy"; }, 2000); }
      function pick() { getSelection().selectAllChildren(pre); pre.focus(); done(false); }
      navigator.clipboard ? navigator.clipboard.writeText(pre.textContent).then(function () { done(true); }, pick) : pick();
    });
  });

  /* --- the opening --- */
  var open = document.querySelector(".open");
  if (!open) return;
  var wide = matchMedia("(min-width: 900px) and (min-height: 520px)");
  var canvas = open.querySelector("canvas"), video = open.querySelector("video"), flat = open.querySelector(".open__flat");
  var pause = open.querySelector(".open__pause"), dot = open.querySelector(".open__scale b");
  var count = +open.dataset.count, files = new Array(count), ready = new Map(), waiting = new Set();
  var at = 0, drawn = -1, running = false, started = false, KEEP = 14;

  function progress() {                                  /* 0 closed, 1 open; a short rest at both ends */
    var r = open.getBoundingClientRect(), way = r.height - innerHeight + 64;
    var x = Math.min(Math.max((64 - r.top) / way, 0), 1);
    return Math.min(Math.max((x - 0.04) / 0.78, 0), 1);
  }
  function load(k) {
    if (files[k]) return files[k];
    var name = String(k).padStart(3, "0") + ".webp";
    return files[k] = fetch(open.dataset.frames + name).then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { b.here = true; files[k].blob = b; return b; }, function () { files[k] = undefined; });
  }
  function prepare(k) {                                  /* only the frames around the one shown are kept unpacked */
    if (k < 0 || k >= count || ready.has(k) || waiting.has(k) || !files[k] || !files[k].blob) return;
    waiting.add(k);
    createImageBitmap(files[k].blob).then(function (m) {
      waiting.delete(k); ready.set(k, m); kick();
    }, function () { waiting.delete(k); });
  }
  function tidy(k) {
    ready.forEach(function (m, j) { if (Math.abs(j - k) > KEEP + 4 && j !== drawn && ready.size > 2 * KEEP) { m.close(); ready.delete(j); } });
  }
  function nearest(k) {
    var best = -1;
    ready.forEach(function (_, j) { if (best < 0 || Math.abs(j - k) < Math.abs(best - k)) best = j; });
    return best;
  }
  function step() {
    var goal = progress(), move = goal - at;
    at = Math.abs(move) < 0.0008 ? goal : at + move * 0.22;
    var k = Math.round(at * (count - 1));
    for (var i = 0; i <= KEEP; i++) { prepare(k + i); prepare(k - i); }
    /* the nearest one already loaded, however far, so that the picture always follows the scroll */
    for (var far = KEEP; far < count && nearest(k) < 0; far++) { prepare(k + far); prepare(k - far); }
    var j = nearest(k);
    if (j >= 0 && j !== drawn) {
      canvas.getContext("2d").drawImage(ready.get(j), 0, 0, canvas.width, canvas.height);
      drawn = j; open.dataset.frame = j;
      open.classList.add("is-drawn");
    }
    tidy(k);
    dot.style.left = (at * 100).toFixed(2) + "%";
    if (at !== goal) requestAnimationFrame(step); else running = false;
  }
  function kick() { if (!running && open.dataset.mode === "scroll") { running = true; requestAnimationFrame(step); } }
  function all() {                                       /* from few and far apart to all of them, four at a time */
    var order = [], had = {};
    [0, count - 1].forEach(function (k) { order.push(k); had[k] = 1; });
    [12, 6, 3, 1].forEach(function (s) { for (var k = 0; k < count; k += s) if (!had[k]) { had[k] = 1; order.push(k); } });
    function next() { if (open.dataset.mode === "scroll" && order.length) { var k = order.shift(); load(k).then(function () { kick(); next(); }); } }
    for (var i = 0; i < 4; i++) next();
  }
  function choose() {
    var mode = calm.matches ? "still" : wide.matches && window.createImageBitmap ? "scroll" : "video";
    if (open.dataset.mode === mode) return;
    open.dataset.mode = mode;
    pause.hidden = mode !== "video";
    video.pause();
    if (mode === "still") flat.src = flat.dataset.src;
    if (mode === "scroll") {
      at = progress();
      if (!started) { started = true; document.readyState === "complete" ? all() : addEventListener("load", all); } else all();
      kick();
    }
    if (mode === "video") {
      if (!video.firstChild) [["webm", "video/webm"], ["mp4", "video/mp4"]].forEach(function (t) {
        var s = document.createElement("source"); s.src = video.dataset[t[0]]; s.type = t[1]; video.appendChild(s);
      });
      play();
    }
  }
  function play() { var p = video.play(); if (p) p.catch(function () { pause.textContent = "Play"; }); }
  video.addEventListener("playing", function () { open.classList.add("is-playing"); pause.textContent = "Pause"; });
  pause.addEventListener("click", function () { if (video.paused) play(); else { video.pause(); pause.textContent = "Play"; } });
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", kick);
  wide.addEventListener("change", choose);
  calm.addEventListener("change", choose);
  choose();
})();
