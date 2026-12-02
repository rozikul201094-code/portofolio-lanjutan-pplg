/* Data proyek. Edit teks di sini; tambah foto dengan mengisi array "foto"
   contoh: foto: [{ src: "img/ctf-1.jpg", cap: "Tampilan soal" }] */
var PROYEK = {
  "web-bisnis": {
    judul: "Pembuatan Web Bisnis", kategori: "Web Development",
    ringkas: "Website untuk bisnis properti hunian dengan tampilan elegan, lengkap dengan menu properti, denah 3D, simulasi KPR, ulasan, dan lokasi.",
    tags: ["Web", "Bisnis", "Properti"],
    hLangkah: "Yang ada di situs",
    langkah: ["Menu navigasi: Beranda, Tentang, Properti, Denah 3D, Simulasi KPR, Ulasan, dan Lokasi", "Hero berfoto penuh dengan judul serif dan dua tombol aksi (Jelajahi Hunian dan Simulasi KPR)", "Palet hijau tua dan emas dengan tipografi serif yang memberi kesan premium"],
    foto: [{ src: "https://cdn.phototourl.com/anon/2026-11-19-68ed12ea-e6fb-425b-92b7-651ba9ecfd74.png", cap: "Tampilan beranda situs" }]
  },
  "ctf-pertama": {
    judul: "Vending Machine", kategori: "Bahasa Pemrograman Python",
    ringkas: "Program simulasi vending machine sederhana yang dibuat dengan Python sebagai latihan logika dan alur program.",
    tags: ["Python", "Vending Machine"],
    hLangkah: "Proses pengerjaan",
    langkah: ["Merancang alur sederhana program vending machine", "Menerapkan logika program menggunakan Python", "Menjalankan program dan memeriksa hasilnya", "Mengevaluasi alur program setelah diuji"],
    belajar: "Menyusun logika program secara berurutan dan menerapkannya menggunakan Python.",
    foto: [{  src:"https://cdn.phototourl.com/anon/2026-11-30-08729d45-df82-4d1f-9969-98baf3260fc4.png", cap:"Hasil RUN"}]
  },
  "home-lab": {
    judul: "Website Kelas X RPL 4", kategori: "Website Kelas",
    ringkas: "Website sederhana untuk mengenalkan kelas X RPL 4 beserta informasi, anggota, dan kegiatan kelas.",
    tags: ["Website Kelas", "Pengenalan"],
    hLangkah: "Langkah pembuatan",
    langkah: [
      "Menentukan tujuan website sebagai media pengenalan kelas X RPL 4",
      "Menyusun struktur halaman menggunakan HTML",
      "Mengatur tampilan dan tata letak dengan CSS",
      "Menambahkan informasi, foto, dan bagian profil kelas",
      "Menguji tampilan di berbagai ukuran layar dan memperbaiki kesalahan"
    ],
    belajar: "Belajar menyusun struktur website, mengatur tampilan responsif, dan menampilkan informasi kelas dengan rapi.",
    foto: [{ src:"https://cdn.phototourl.com/anon/2026-12-01-649e575f-49ec-48b0-862f-5d6c104ffa7c.png",cap:"WEB KLS"}]
  },

};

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
  document.getElementById("year").textContent = new Date().getFullYear();

  var id = new URLSearchParams(location.search).get("p");
  var p = Object.prototype.hasOwnProperty.call(PROYEK, id) ? PROYEK[id] : null;
  var box = document.getElementById("detail");

  if (!p) {
    box.innerHTML = '<h1 class="detail-title">Proyek tidak ditemukan</h1><p class="detail-lead">Kembali ke <a class="project-link" href="index.html#proyek">daftar proyek</a>.</p>';
    return;
  }
  document.title = p.judul + " | Mohammad Rozikul Bahren";

  var foto = p.foto.length
    ? p.foto.map(function (f) {
        return '<figure class="shot"><img src="' + f.src + '" alt="' + (f.cap || p.judul) + '" loading="lazy">' +
               (f.cap ? "<figcaption>" + f.cap + "</figcaption>" : "") + "</figure>";
      }).join("")
    : '<div class="shot shot-empty">Foto proyek belum ditambahkan</div>';

  var keys = Object.keys(PROYEK), next = PROYEK[keys[(keys.indexOf(id) + 1) % keys.length]], nextId = keys[(keys.indexOf(id) + 1) % keys.length];

  box.innerHTML =
    '<p class="project-cat">' + p.kategori + "</p>" +
    '<h1 class="detail-title">' + p.judul + "</h1>" +
    '<p class="detail-lead">' + p.ringkas + "</p>" +
    '<div class="project-tags">' + p.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" +
    '<div class="gallery">' + foto + "</div>" +
    '<h2 class="detail-h">' + (p.hLangkah || "Langkah pengerjaan") + '</h2><ol class="detail-steps">' + p.langkah.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ol>" +
    (p.belajar ? '<h2 class="detail-h">Yang saya pelajari</h2><p class="detail-lead">' + p.belajar + "</p>" : "") +
    '<a class="btn btn-secondary next-proj" href="proyek.html?p=' + nextId + '">Proyek berikutnya: ' + next.judul + " →</a>";
})();