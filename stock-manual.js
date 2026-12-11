/* Stock Pagi/Sore Manual v2 — form input + hasil gambar JPG (meniru tabel Excel "STOCK GUDANG DEPO PARUNG"). ES5, aman Chrome 109 / Win7. */
(function () {
  "use strict";
  var KEY = "lp_stock_manual2", SC = 3;
  var TITLES = ["Air Mineral & Vit", "Mizone & SGM", "Galon"];
  var MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  /* [nama, satuan, (3 = nama kolom putih seperti di template)] — urutan persis gambar template */
  var GROUPS = [
    [["AQ.200ML", "BOX"], ["AQ.220ML CUBE", "BOX"], ["AQ.330ML", "BOX"], ["AQ.330ML HOKBEN", "BOX"], ["AQ.380ML REFLECTION", "BOX"],
      ["AQ.600ML OPP GOSOK", "BOX"], ["AQ.600ML OPP GOSOK", "PCS", 1], ["AQ 750ML", "BOX"], ["AQ.1500ML", "BOX"], ["AQ.10L OPP 48MM", "PCS"],
      ["VT.200ML", "BOX"], ["VT.330ML", "BOX"], ["VT.550ML", "BOX"], ["VT.1500ML", "BOX"], ["VT.220ML BOTTLE", "BOX"]],
    [["MIZONE ACTIVE LYCHEE LEMON 500 ML", "BOX"], ["MIZONE COCO BOOST 500 ML", "BOX"], ["MIZONE MOOD UP CHANBERRY 500 ML", "BOX"],
      ["SGM VITAGROW CHOCO 6X245G SAP HMLY", "BOX"], ["SGM VITAGROW CHOCO 1X245G SAP HMLY", "POUCH"], ["SGM VITAGROW CHOCO 120X35G SCH HMLY", "BOX"],
      ["SGM VITAGROW CHOCO 1X35G SCH HMLY", "BOX"], ["SGM VITAGROW CHOCO 10X35G SCH HMLY", "RENCENG"]],
    [["PC AQ.5 GLN ISI", "GALLON"], ["PC AQ.5 GLN BTL PC", "GALLON"], ["VT.5 GLN ISI", "GALLON"], ["VT.5 GLN BTL", "GALLON"],
      ["PET AQ.5 GLN ISI", "GALLON"], ["PET AQ.5 GLN BTL", "GALLON"], ["VT.5 GLN ISI PET", "GALLON"], ["VT.5 GLN BTL PET", "GALLON"]]
  ];
  var st, root;

  function two(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function num(x) { var n = parseInt(x, 10); return isNaN(n) ? 0 : n; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function longDate(v) { var p = String(v).split("-"); return p.length === 3 ? parseInt(p[2], 10) + " " + MONTHS[parseInt(p[1], 10) - 1] + " " + p[0] : ""; }
  function pk(p) { return p[0] + "|" + p[1]; }
  function load() {
    var d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    var now = new Date();
    st = { tgl: iso(now), sesi: now.getHours() < 12 ? "PAGI" : "SORE", v: d.v || {}, hid: d.hid || {} };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: st.v, hid: st.hid })); } catch (e) {} }
  function val(p) { return st.v[pk(p)] || ["", "", ""]; }
  function shown(g) { return g.filter(function (p) { return !st.hid[pk(p)]; }); }
  function hidCount() { var n = 0; GROUPS.forEach(function (g) { g.forEach(function (p) { if (st.hid[pk(p)]) n++; }); }); return n; }
  function sums() {
    var s = [0, 0, 0, 0], filled = 0;
    GROUPS.forEach(function (g) { shown(g).forEach(function (p) {
      var v = val(p), a = num(v[0]), b = num(v[1]), c = num(v[2]);
      s[0] += a; s[1] += b; s[2] += c; s[3] += a + b + c; if (v[0] !== "" || v[1] !== "" || v[2] !== "") filled++;
    }); });
    return { l: s[0], b: s[1], r: s[2], t: s[3], f: filled };
  }
  var ICO_RELOAD = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';
  var ICO_DL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>';
  var ICO_SH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';

  /* ---------- gambar (canvas) — meniru template Excel gambar nomor 2 ---------- */
  function draw(cv) {
    var W = 800, cw = [314, 148, 92, 85, 80, 81], xs = [0], i, RH = 20, TITLE = 46, TG = 24, BL = 24;
    for (i = 0; i < cw.length; i++) xs.push(xs[i] + cw[i]);
    var vg = GROUPS.map(shown).filter(function (x) { return x.length; }), rows = 1;
    vg.forEach(function (x) { rows += x.length + 1; });
    var H = TITLE + TG + BL + rows * RH + BL + 1;
    cv.width = W * SC; cv.height = H * SC;
    var c = cv.getContext("2d"); c.setTransform(SC, 0, 0, SC, 0, 0);
    c.fillStyle = "#fff"; c.fillRect(0, 0, W, H);
    var SANS = 'Calibri,"Segoe UI",Arial,sans-serif', SERIF = 'Cambria,"Times New Roman",Times,serif';
    var BLUE = "#95B3D7", GREEN = "#EBF0DF", ORG = "#F1C09A", GRID = "#d6d6d6", y = 0;
    c.textBaseline = "middle";
    function grid(h) {
      c.strokeStyle = GRID; c.lineWidth = 0.7;
      for (var k = 0; k < cw.length; k++) c.strokeRect(xs[k] + 0.5, y + 0.5, cw[k] - 1, h - 1);
    }
    /* judul */
    c.strokeStyle = GRID; c.lineWidth = 0.7; c.strokeRect(0.5, 0.5, W - 1, TITLE - 1);
    c.fillStyle = "#000"; c.font = "bold 23px " + SANS; c.textAlign = "center";
    c.fillText("STOCK GUDANG DEPO PARUNG", W / 2, TITLE / 2 - 1);
    var tw = c.measureText("STOCK GUDANG DEPO PARUNG").width;
    c.fillRect(W / 2 - tw / 2, TITLE / 2 + 11, tw, 1.4);
    y = TITLE; grid(TG);
    c.font = "bold 14px " + SANS;
    c.fillText("TANGGAL", cw[0] / 2, y + TG / 2 + 0.5);
    c.fillText(longDate(st.tgl), xs[1] + cw[1] / 2, y + TG / 2 + 0.5);
    c.fillText(st.sesi, xs[3] + (cw[3] + cw[4] + cw[5]) / 2, y + TG / 2 + 0.5);
    y += TG; grid(BL); y += BL;
    function cell(ci, fill, text, bold, align, left) {
      c.fillStyle = fill; c.fillRect(xs[ci], y, cw[ci], RH);
      c.strokeStyle = ci < 2 || fill === BLUE ? "#1a1a1a" : "rgba(110,60,20,.38)"; c.lineWidth = 0.7;
      c.strokeRect(xs[ci] + 0.5, y + 0.5, cw[ci] - 1, RH - 1);
      if (text !== "") {
        c.fillStyle = "#000"; c.textAlign = align || "center";
        c.font = (bold ? "bold " : "") + (ci === 1 && !bold ? "12.5px " + SERIF : "13px " + SERIF);
        c.fillText(text, align === "left" ? xs[ci] + 3 : xs[ci] + cw[ci] / 2, y + RH / 2 + 0.5);
      }
    }
    ["", "Satuan", "Layak Jual", "BS", "Reject", "Total Fisik"].forEach(function (t, k) { cell(k, BLUE, t, true); });
    y += RH;
    vg.forEach(function (grp) {
      grp.forEach(function (p) {
        var v = val(p), l = num(v[0]), b = num(v[1]), rj = num(v[2]);
        cell(0, p[2] ? "#fff" : GREEN, p[0], true, "left"); cell(1, "#fff", p[1], false);
        cell(2, ORG, v[0] === "" ? "" : String(l)); cell(3, ORG, v[1] === "" ? "" : String(b)); cell(4, ORG, v[2] === "" ? "" : String(rj));
        cell(5, ORG, String(l + b + rj));
        y += RH;
      });
      for (i = 0; i < 6; i++) cell(i, BLUE, "");
      y += RH;
    });
    grid(BL);
  }

  /* ---------- halaman ---------- */
  function fieldRow(p) {
    var v = val(p), k = esc(pk(p));
    return '<div class="sm-row" data-n="' + k + '"><div class="sm-name"><b>' + esc(p[0]) + '</b><i>' + esc(p[1]) + '</i></div>' +
      ["Layak", "BS", "Reject"].map(function (L, j) { return '<label class="sm-f"><span>' + L + '</span><input type="number" min="0" inputmode="numeric" pattern="[0-9]*" enterkeyhint="next" data-k="' + j + '" value="' + esc(v[j]) + '" placeholder="0" aria-label="' + L + ' ' + esc(p[0]) + ' ' + esc(p[1]) + '"></label>'; }).join("") +
      '<div class="sm-tot"><span>Total</span><b>' + (num(v[0]) + num(v[1]) + num(v[2])) + '</b></div>' +
      '<button type="button" class="sm-x" data-x="' + k + '" title="Hapus produk ini dari daftar" aria-label="Hapus ' + esc(p[0]) + '">&times;</button></div>';
  }
  function formHtml() {
    var h = GROUPS.map(function (g, gi) {
      var v = shown(g);
      return v.length ? '<section class="sm-grp"><header class="sm-gh"><div class="sm-gt"><h3>' + TITLES[gi] + '</h3><em>' + v.length + ' produk</em></div><div class="sm-cols" aria-hidden="true"><span>Layak</span><span>BS</span><span>Reject</span><span>Total</span></div></header>' + v.map(fieldRow).join("") + '</section>' : "";
    }).join("");
    return h || '<p class="sm-empty">Semua produk dihapus dari daftar. Tekan <b>Muat ulang</b> untuk mengembalikan.</p>';
  }
  function reloadLabel() { var n = hidCount(); return ICO_RELOAD + '<span>Muat ulang' + (n ? ' (' + n + ' dihapus)' : '') + '</span>'; }
  function statsHtml() {
    var s = sums();
    function k(l, v, c) { return '<div class="sm-k ' + c + '"><span>' + l + '</span><b>' + fmt(v) + '</b></div>'; }
    return k("Layak Jual", s.l, "ok") + k("BS", s.b, "bs") + k("Reject", s.r, "rj") + k("Total Fisik", s.t, "tt");
  }
  function render(el) {
    load(); root = el;
    el.innerHTML = '<section class="sm2" data-tab="isi">' +
      '<div class="sm-hero"><span class="sm-eyebrow"><i></i>Stock Gudang &bull; Depo Parung</span><h1>Stock Pagi/Sore Manual</h1>' +
      '<p>Isi saldo <b>Layak</b>, <b>BS</b>, dan <b>Reject</b> tiap produk. Total Fisik dihitung otomatis dan hasilnya berupa gambar JPG siap kirim. Produk yang tidak perlu bisa dihapus dengan tombol &times;; tombol Muat ulang mengembalikannya.</p></div>' +
      '<div class="sm-tabs" role="tablist"><button type="button" class="on" data-tab="isi" role="tab">Isi data</button><button type="button" data-tab="hasil" role="tab">Hasil gambar</button></div>' +
      '<div class="sm-grid"><div class="sm-card sm-fm"><div class="sm-bar"><h2>Isi data</h2><button type="button" class="sm-btn sm-ghost" id="smRl">' + reloadLabel() + '</button></div>' +
      '<div class="sm-meta"><label class="sm-fld"><span>Tanggal</span><input type="date" id="smT" value="' + st.tgl + '"></label>' +
      '<div class="sm-fld"><span>Pagi / Sore</span><div class="sm-seg" id="smS" role="group"><button type="button" data-s="PAGI"' + (st.sesi === "PAGI" ? ' class="on"' : "") + '>Pagi</button><button type="button" data-s="SORE"' + (st.sesi === "SORE" ? ' class="on"' : "") + '>Sore</button></div></div></div>' +
      '<div class="sm-stats" id="smSt">' + statsHtml() + '</div>' +
      '<div id="smForm">' + formHtml() + '</div>' +
      '<div class="sm-actions"><button type="button" class="sm-btn sm-ghost" id="smClr">Kosongkan semua angka</button></div></div>' +
      '<div class="sm-card sm-pv"><div class="sm-bar"><h2>Hasil gambar</h2><span class="sm-badge" id="smBd"></span></div><div class="sm-paper"><canvas id="smC" class="sm-cv"></canvas></div>' +
      '<div class="sm-dl"><button type="button" class="sm-btn sm-primary" id="smDl">' + ICO_DL + '<span>Unduh JPG</span></button><button type="button" class="sm-btn sm-second" id="smSh" hidden>' + ICO_SH + '<span>Bagikan / simpan ke galeri</span></button></div></div></div></section>';
    var cv = el.querySelector("#smC"), sec = el.querySelector(".sm2");
    function badge() { el.querySelector("#smBd").textContent = longDate(st.tgl) + " • " + st.sesi; }
    function redraw() { draw(cv); badge(); el.querySelector("#smSt").innerHTML = statsHtml(); }
    function repaint() { var y = window.pageYOffset; el.querySelector("#smForm").innerHTML = formHtml(); el.querySelector("#smRl").innerHTML = reloadLabel(); window.scrollTo(0, y); redraw(); }
    el.addEventListener("input", function (e) {
      var t = e.target, row = t.closest && t.closest(".sm-row");
      if (row) {
        var n = row.getAttribute("data-n"), a = [0, 1, 2].map(function (k) { return row.querySelector('[data-k="' + k + '"]').value; });
        st.v[n] = a; row.querySelector(".sm-tot b").textContent = num(a[0]) + num(a[1]) + num(a[2]); save();
      } else if (t.id === "smT") st.tgl = t.value; else return;
      redraw();
    });
    el.addEventListener("focusin", function (e) { var t = e.target; if (t.tagName === "INPUT" && t.type === "number" && t.select) { try { t.select(); } catch (x) {} } });
    el.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || e.target.tagName !== "INPUT" || e.target.type !== "number") return;
      e.preventDefault();
      var all = [].slice.call(el.querySelectorAll("#smForm input")), i = all.indexOf(e.target);
      if (i > -1 && all[i + 1]) all[i + 1].focus(); else e.target.blur();
    });
    function name() { return "Stock-Gudang-Parung-" + st.tgl + "-" + st.sesi + ".jpg"; }
    function blob(cb) { draw(cv); cv.toBlob(cb, "image/jpeg", 0.95); }
    el.addEventListener("click", function (e) {
      var T = e.target.closest ? e.target : e.target.parentNode;
      var tb = T.closest("[data-tab]"); if (tb && tb.parentNode.className === "sm-tabs") {
        sec.setAttribute("data-tab", tb.getAttribute("data-tab"));
        [].forEach.call(el.querySelectorAll(".sm-tabs button"), function (b) { b.className = b === tb ? "on" : ""; });
        window.scrollTo(0, 0); return;
      }
      var sb = T.closest("[data-s]");
      if (sb) { st.sesi = sb.getAttribute("data-s"); [].forEach.call(el.querySelectorAll("#smS button"), function (b) { b.className = b === sb ? "on" : ""; }); redraw(); return; }
      var xb = T.closest("[data-x]");
      if (xb) { st.hid[xb.getAttribute("data-x")] = 1; save(); repaint(); return; }
      if (T.closest("#smRl")) { st.hid = {}; save(); repaint(); return; }
      var b2 = T.closest("button"), id = b2 ? b2.id : "";
      if (id === "smDl") blob(function (b) {
        if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(b, name()); return; }
        var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name(); document.body.appendChild(a); a.click();
        setTimeout(function () { document.body.removeChild(a); }, 500);
      });
      else if (id === "smSh") blob(function (b) {
        var f = new File([b], name(), { type: "image/jpeg" });
        navigator.share({ files: [f], title: "Stock Gudang Depo Parung " + st.sesi }).catch(function () {});
      });
      else if (id === "smClr" && window.confirm("Kosongkan semua angka?")) { st.v = {}; save(); repaint(); }
    });
    try { var tf = new File([""], "a.jpg", { type: "image/jpeg" }); if (navigator.canShare && navigator.canShare({ files: [tf] })) el.querySelector("#smSh").hidden = false; } catch (x) {}
    redraw();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#/stock-manual"]'); if (!a) return;
    var d = document.getElementById("mobileDrawer"); if (d) d.classList.remove("open");
    var h = document.getElementById("hamburgerBtn"); if (h) h.setAttribute("aria-expanded", "false");
    [].forEach.call(document.querySelectorAll(".nav-dropdown.open"), function (o) { o.classList.remove("open"); });
  });
  window.StockManual = { render: render };
})();
