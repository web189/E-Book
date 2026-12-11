/* splash.js — urutan "boot" 4 detik (versi ringan untuk PC lama). Mandiri, tidak bergantung app.js. */
(function () {
  "use strict";
  var el = document.getElementById("spl");
  if (!el) return;
  var root = document.documentElement;
  var skip = false;
  try { if (sessionStorage.getItem("lp_skip_splash")) { skip = true; sessionStorage.removeItem("lp_skip_splash"); } } catch (e) {}

  var TOTAL = skip ? 700 : 4000;      // lama tampil
  var FILL = skip ? 450 : 3550;       // waktu bar mencapai 100%
  var arc = el.querySelector(".sp-arc");
  var bar = el.querySelector(".sp-bar i");
  var pct = el.querySelector("#spPct");
  var net = el.querySelector("#spNet");
  var steps = el.querySelectorAll(".sp-steps li");
  var logEl = el.querySelector("#spLog");
  var LOGS = ["menyiapkan sistem", "menghubungkan database DMS", "memuat modul materi", "mengaktifkan mode offline", "siap digunakan"];
  var lastLog = -1;
  var THR = [0.2, 0.46, 0.72, 0.96];
  var C = 2 * Math.PI * 118;
  if (arc) { arc.style.strokeDasharray = C; arc.style.strokeDashoffset = C; }

  if (net) {
    var on = navigator.onLine !== false;
    net.textContent = on ? "● Online" : "● Offline";
    if (!on) net.className = "sp-net off";
  }

  var t0 = Date.now(), done = false;
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function paint(p) {
    if (arc) arc.style.strokeDashoffset = (C * (1 - p)).toFixed(1);
    if (bar) bar.style.transform = "scaleX(" + p.toFixed(3) + ")";
    if (pct) pct.innerHTML = Math.round(p * 100) + "<em>%</em>";
    for (var i = 0; i < steps.length; i++) {
      var cls = p >= THR[i] ? "done" : (i === 0 || p >= THR[i - 1] ? "on" : "");
      if (steps[i].className !== cls) steps[i].className = cls;
    }
    var li = p >= 1 ? 4 : (p >= THR[2] ? 3 : (p >= THR[1] ? 2 : (p >= THR[0] ? 1 : 0)));
    if (logEl && li !== lastLog) { lastLog = li; logEl.innerHTML = "&rsaquo; " + LOGS[li]; }
  }
  function tick() {
    if (done) return;
    var p = ease(Math.min(1, (Date.now() - t0) / FILL));
    paint(p);
    if (p < 1) setTimeout(tick, 66);
  }
  tick();

  function finish() {
    if (done) return; done = true;
    paint(1);
    el.classList.add("sp-out");
    root.classList.remove("is-loading");
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 450);
  }
  /* Deteksi perangkat lambat (PC lama tanpa GPU): bila frame di awal terlalu lambat,
     hentikan semua animasi (.sp-lite) supaya bar & persen tetap mulus. */
  (function () {
    if (!window.requestAnimationFrame) return;
    var last = 0, n = 0, d = [];
    function f(t) {
      if (done) return;
      if (last) d.push(t - last);
      last = t;
      if (++n < 14) { requestAnimationFrame(f); return; }
      d = d.slice(3).sort(function (a, b) { return a - b; });
      if (d[Math.floor(d.length / 2)] > 38) el.className += " sp-lite";
    }
    requestAnimationFrame(f);
  })();

  setTimeout(finish, TOTAL - 350);
  setTimeout(finish, TOTAL + 1500);   // pengaman
})();
