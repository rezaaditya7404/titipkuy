/* ====== EDIT DATA DI SINI SAJA ====== */
const DATA = {
  instagram: "titipkuy.supply",           // username tanpa @
  igLink:    "https://www.instagram.com/titipkuy.supply",
  whatsapp:  "6285122753606",             // format 62..., tanpa 0 / + di depan
  tampilanWA:"0851-2275-3606",
  wilayah:   ["Bumijawa", "Bojong", "Lebaksiu", "Sekitarnya"],
  barang: [
    ["🍜", "Makanan & minuman"],
    ["🛒", "Belanja harian"],
    ["💊", "Obat & apotek"],
    ["📦", "Paket & dokumen"],
    ["🛍️", "Barang online shop"],
    ["✨", "Lainnya, tanya dulu"]
  ],
  catatan:   "Harga barang sesuai harga beli, ditambah ongkos titip yang disesuaikan dengan jarak dan jenis barang. Tanyakan dulu lewat chat sebelum order.",
  pesanWA:   "Halo Titipkuy, saya mau jastip.\nBarang: \nJumlah: \nAlamat antar: "
};
/* =================================== */

const $ = id => document.getElementById(id);
const waLink = "https://wa.me/" + DATA.whatsapp + "?text=" + encodeURIComponent(DATA.pesanWA);

["wa-main","c-wa","wa-sticky"].forEach(id => $(id).href = waLink);
$("wa-text").textContent = DATA.tampilanWA;

["ig-main","c-ig"].forEach(id => $(id).href = DATA.igLink);
$("ig-text").textContent = "@" + DATA.instagram;

DATA.wilayah.forEach(t => {
  const li = document.createElement("li");
  li.textContent = t;
  $("wilayah").appendChild(li);
});

DATA.barang.forEach(([em, nama]) => {
  const d = document.createElement("div");
  d.className = "item";
  const e = document.createElement("span");
  e.className = "em";
  e.textContent = em;
  d.appendChild(e);
  d.appendChild(document.createTextNode(nama));
  $("barang").appendChild(d);
});

$("catatan").textContent = DATA.catatan;
$("tahun").textContent = new Date().getFullYear();
