/* Tema gelap / terang (default gelap) */
(function () {
  var root = document.documentElement, btn = document.getElementById("themeToggle");
  try { var s = localStorage.getItem("portfolio-theme"); if (s) root.setAttribute("data-theme", s); } catch (e) {}
  function sync() { btn.textContent = root.getAttribute("data-theme") === "light" ? "🌙" : "☀️"; }
  sync();
  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
    sync();
  });
})();

/* Menu mobile */
(function () {
  var toggle = document.getElementById("navToggle"), links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    toggle.textContent = links.classList.toggle("open") ? "✕" : "☰";
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { links.classList.remove("open"); toggle.textContent = "☰"; });
  });
})();

/* Gerakkan kartu identitas dengan mouse, sentuhan, atau tombol panah */
(function () {
  var card = document.querySelector(".id-wrap");
  var boundary = document.querySelector(".hero");
  var offsetX = 0, offsetY = 0;
  var dragStart = null;

  function clampOffset(x, y, rect, baseX, baseY) {
    var bounds = boundary.getBoundingClientRect();
    return {
      x: Math.min(Math.max(x, baseX + bounds.left - rect.left), baseX + bounds.right - rect.right),
      y: Math.min(Math.max(y, baseY + bounds.top - rect.top), baseY + bounds.bottom - rect.bottom)
    };
  }

  function applyOffset(x, y) {
    offsetX = x;
    offsetY = y;
    card.style.translate = offsetX + "px " + offsetY + "px";
  }

  card.addEventListener("pointerdown", function (event) {
    if (event.button !== 0) return;
    event.preventDefault();
    card.classList.add("is-dragging");
    card.setPointerCapture(event.pointerId);
    dragStart = {
      x: event.clientX,
      y: event.clientY,
      offsetX: offsetX,
      offsetY: offsetY,
      rect: card.getBoundingClientRect()
    };
  });

  card.addEventListener("pointermove", function (event) {
    if (!dragStart) return;
    var deltaX = event.clientX - dragStart.x;
    var deltaY = event.clientY - dragStart.y;
    var next = clampOffset(
      dragStart.offsetX + deltaX,
      dragStart.offsetY + deltaY,
      dragStart.rect,
      dragStart.offsetX,
      dragStart.offsetY
    );
    applyOffset(next.x, next.y);
  });

  function stopDragging() {
    dragStart = null;
    card.classList.remove("is-dragging");
  }

  card.addEventListener("pointerup", stopDragging);
  card.addEventListener("pointercancel", stopDragging);
  card.addEventListener("lostpointercapture", stopDragging);

  card.addEventListener("keydown", function (event) {
    var step = event.shiftKey ? 30 : 10;
    var x = offsetX, y = offsetY;
    if (event.key === "ArrowLeft") x -= step;
    else if (event.key === "ArrowRight") x += step;
    else if (event.key === "ArrowUp") y -= step;
    else if (event.key === "ArrowDown") y += step;
    else return;

    event.preventDefault();
    var next = clampOffset(x, y, card.getBoundingClientRect(), offsetX, offsetY);
    applyOffset(next.x, next.y);
  });
})();

/* Animasi terminal */
(function () {
  var body = document.getElementById("terminalBody");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seq = [
    ["cmd", "whoami"], ["out", "mohammad_rozikul_bahren"],
    ["cmd", "cat fokus.txt"], ["out", "Development · HTML · CSS · JavaScript · Python"],
    ["cmd", "status --belajar"], ["out", "pemula: true  |  konsisten: true"]
  ];
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function type(el, text) {
    for (var i = 0; i < text.length; i++) { el.textContent += text[i]; await wait(38); }
  }
  function prompt(line) {
    var p = document.createElement("span");
    p.className = "term-prompt"; p.textContent = "$ ";
    line.appendChild(p);
  }
  async function run() {
    for (var i = 0; i < seq.length; i++) {
      var line = document.createElement("div");
      line.className = "term-line";
      if (seq[i][0] === "cmd") {
        prompt(line);
        var cmd = document.createElement("span");
        line.appendChild(cmd); body.appendChild(line);
        if (reduced) cmd.textContent = seq[i][1]; else await type(cmd, seq[i][1]);
        await wait(220);
      } else {
        line.textContent = seq[i][1]; line.style.color = "var(--muted)";
        body.appendChild(line); await wait(180);
      }
    }
    var last = document.createElement("div");
    last.className = "term-line"; prompt(last);
    var cur = document.createElement("span"); cur.className = "term-cursor";
    last.appendChild(cur); body.appendChild(last);
  }
  run();
})();

/* Filter proyek */
(function () {
  var btns = document.querySelectorAll(".filter-btn"), cards = document.querySelectorAll(".project-card");
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      btns.forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      var cat = b.getAttribute("data-filter");
      cards.forEach(function (c) {
        c.style.display = (cat === "semua" || c.getAttribute("data-category") === cat) ? "" : "none";
      });
    });
  });
})();

/* Form kontak (membuka aplikasi email) */
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("cfName").value.trim();
  var email = document.getElementById("cfEmail").value.trim();
  var msg = document.getElementById("cfMessage").value.trim();
  window.location.href = "mailto:rozikul201094@gmail.com" +
    "?subject=" + encodeURIComponent("Pesan dari Portofolio - " + name) +
    "&body=" + encodeURIComponent(msg + "\n\nDari: " + name + " (" + email + ")");
});

/* Tahun footer & tombol ke atas */
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("toTop").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Data prestasi. Tambah satu objek per prestasi, taruh fotonya di folder img/
   contoh:
   { judul: "Juara 1 Lomba ...", tahun: "2026", penyelenggara: "Nama penyelenggara",
     desk: "Satu atau dua kalimat tentang prestasinya.", foto: "img/prestasi-1.jpg" }
   "desk" dan "foto" boleh dikosongkan. */
var PRESTASI = [
  {
    judul: "LKBB SE JAWA TIMUR DI SMA NEGRI 19 SURABAYA",
    foto: "https://cdn.phototourl.com/anon/2026-11-20-bb2ba88a-b884-4fa6-969d-2598d3ba086e.jpg"
  },
  {
    judul: "LKBB SE JAWA TIMUR DI SMA NEGRI 1 DRIYOREJO",
    foto: "https://cdn.phototourl.com/anon/2026-11-20-9fd57ecc-f25e-4b40-b53b-b0834282900b.jpg"
  },
  {
    judul: "Menyelesaikan Pembelajaran DI SOLOLEARN",
    foto: "https://cdn.phototourl.com/anon/2026-11-27-21d6de57-5cf0-4405-be7a-5330d50c898b.jpg"
  },
  {
    judul: "Menyelesaikan Pembelajaran DI SOLOLEARN",
    foto: "https://cdn.phototourl.com/anon/2026-11-27-16fecec2-ead2-4fdf-aa0d-c7005d039f9d.jpg"
},
];

(function () {
  var box = document.getElementById("awards");
  var dlg = document.getElementById("lightbox");
  var big = dlg.querySelector("img"), cap = dlg.querySelector("figcaption");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  if (!PRESTASI.length) {
    box.appendChild(el("div", "awards-empty", "Prestasi dan dokumentasinya akan ditambahkan di sini."));
  }

  PRESTASI.forEach(function (p) {
    var card = el("article", "award");
    var frame;
    if (p.foto) {
      frame = el("button", "award-img");
      frame.type = "button";
      frame.setAttribute("aria-label", "Perbesar foto: " + p.judul);
      var img = el("img");
      img.src = p.foto; img.alt = p.judul; img.loading = "lazy";
      frame.appendChild(img);
      frame.addEventListener("click", function () {
        big.src = p.foto; big.alt = p.judul;
        cap.textContent = p.judul + (p.tahun ? " (" + p.tahun + ")" : "");
        dlg.showModal();
      });
    } else {
      frame = el("div", "award-img", "🏆");
    }
    card.appendChild(frame);
    if (p.tahun) card.appendChild(el("p", "award-year", p.tahun));
    card.appendChild(el("h3", "award-title", p.judul));
    if (p.penyelenggara) card.appendChild(el("p", "award-by", p.penyelenggara));
    if (p.desk) card.appendChild(el("p", "award-desc", p.desk));
    box.appendChild(card);
  });

  document.getElementById("lbClose").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();