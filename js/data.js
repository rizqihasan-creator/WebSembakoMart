/*
 * SEMBAKOMART - DATA UTAMA
 * ------------------------------------------------------------
 * Gambar produk lokal dapat disimpan di folder: assets/products/
 * Contoh: assets/products/beras-premium.jpg
 * Isi kolom URL gambar dengan path tersebut saat menambah produk.
 * Jika dikosongkan, aplikasi memakai gambar bawaan kategori.
 */
(() => {
  "use strict";

  const KEYS = {
    products: "sembakomart_products_v1",
    sales: "sembakomart_sales_v1"
  };

   const imageByCategory = {
    Lainnya: "assets/products/le minerale 600 ml.jpeg"
  };
  // ============================================================
  // GAMBAR MASING-MASING PRODUK
  // Ganti nama file sesuai gambar di assets/products/
  // ============================================================

  const imageByProduct = {

    // BERAS
    "SM001": "assets/products/beras-ekonomis.jpeg",
    "SM002": "assets/products/beras-standar.jpeg",
    "SM003": "assets/products/beras-premium.jpeg",
    "SM004": "assets/products/beras-ramos.jpeg",
    "SM005": "assets/products/beras-pandan-wangi.jpeg",

    // MINYAK
    "SM006": "assets/products/minyak-ekonomis.jpeg",
    "SM007": "assets/products/minyak-standar.jpeg",
    "SM008": "assets/products/minyak-premium.jpeg",
    "SM009": "assets/products/minyak-2-liter.jpeg",
    "SM010": "assets/products/minyak-1-dus.jpeg",

    // GULA
    "SM011": "assets/products/gula-ekonomis.jpeg",
    "SM012": "assets/products/gula-standar.jpeg",
    "SM013": "assets/products/gula-premium.jpeg",
    "SM014": "assets/products/gula-merah.jpeg",

    // TELUR
    "SM015": "assets/products/telur-negeri.jpeg",
    "SM016": "assets/products/telur-kampung.jpeg",

    // TEPUNG
    "SM017": "assets/products/tepung-ekonomis.jpeg",
    "SM018": "assets/products/tepung-standar.jpeg",
    "SM019": "assets/products/tepung-tapioka.jpeg",
    "SM020": "assets/products/tepung-beras.jpeg",

    // MI INSTAN
    "SM021": "assets/products/mi-goreng.jpeg",
    "SM022": "assets/products/mi-kuah.jpeg",
    "SM023": "assets/products/mi-instan-1-dus.jpeg",

    // BUMBU
    "SM024": "assets/products/garam.jpeg",
    "SM025": "assets/products/kecap-manis.jpeg",
    "SM026": "assets/products/saus-sambal.jpeg",
    "SM027": "assets/products/merica.jpeg",
    "SM028": "assets/products/kaldu-bubuk.jpeg",

    // MINUMAN
    "SM029": "assets/products/kopi-sachet.jpeg",
    "SM030": "assets/products/teh-celup.jpeg",
    "SM031": "assets/products/le minerale 600 ml.jpeg", //sudah di ubah
    "SM032": "assets/products/le minerale 1500 ml.jpeg", //sudah di ubah
    "SM033": "assets/products/le minerale 600 ml 1dus.jpeg", //sudah di ubah
    "SM034": "assets/products/susu-uht.jpeg",
    "SM035": "assets/products/susu-kental-manis.jpeg",

    // PRODUK RUMAH TANGGA
    "SM036": "assets/products/sabun-mandi.jpeg",
    "SM037": "assets/products/deterjen.jpeg",
    "SM038": "assets/products/sabun-cuci-piring.jpeg",
    "SM039": "assets/products/pasta-gigi.jpeg",
    "SM040": "assets/products/tisu.jpeg",

    // BUMBU TAMBAHAN
    "SM041": "assets/products/kecap-asin.jpeg",

    // MAKANAN
    "SM042": "assets/products/margarin.jpeg",
    "SM043": "assets/products/sarden.jpeg",
    "SM044": "assets/products/biskuit.jpeg",

    // PRODUK DUS
    "SM045": "assets/products/kecap-manis-1-dus.jpg"

  };


  // Format: ID, nama, kategori, tingkatan, harga, stok, satuan, stok minimum.
  // Harga di bawah adalah contoh dan bisa diubah melalui menu Data Produk.
  const seed = [
    ["SM001", "Beras Ekonomis 5 kg", "Beras", "Ekonomis", 65000, 18, "karung", 5],
    ["SM002", "Beras Standar 5 kg", "Beras", "Standar", 75000, 24, "karung", 5],
    ["SM003", "Beras Premium 5 kg", "Beras", "Premium", 85000, 12, "karung", 5],
    ["SM004", "Beras Ramos 10 kg", "Beras", "", 148000, 10, "karung", 3],
    ["SM005", "Beras Pandan Wangi 5 kg", "Beras", "", 82000, 9, "karung", 3],
    ["SM006", "Minyak Goreng Ekonomis 1 L", "Minyak", "Ekonomis", 15000, 30, "botol", 8],
    ["SM007", "Minyak Goreng Standar 1 L", "Minyak", "Standar", 17000, 26, "botol", 8],
    ["SM008", "Minyak Goreng Premium 1 L", "Minyak", "Premium", 20000, 14, "botol", 5],
    ["SM009", "Minyak Goreng 2 L", "Minyak", "", 34000, 16, "pouch", 5],
    ["SM010", "Minyak Goreng 1 Dus (12 L)", "Minyak", "", 198000, 5, "dus", 2],
    ["SM011", "Gula Pasir Ekonomis 1 kg", "Gula", "Ekonomis", 15000, 20, "kg", 5],
    ["SM012", "Gula Pasir Standar 1 kg", "Gula", "Standar", 17000, 17, "kg", 5],
    ["SM013", "Gula Pasir Premium 1 kg", "Gula", "Premium", 19000, 10, "kg", 5],
    ["SM014", "Gula Merah 1 kg", "Gula", "", 22000, 12, "kg", 4],
    ["SM015", "Telur Ayam Negeri 1 kg", "Telur", "Ekonomis", 26000, 15, "kg", 5],
    ["SM016", "Telur Ayam Kampung 1 kg", "Telur", "Premium", 48000, 8, "kg", 3],
    ["SM017", "Tepung Terigu Ekonomis 1 kg", "Tepung", "Ekonomis", 10000, 25, "kg", 5],
    ["SM018", "Tepung Terigu Standar 1 kg", "Tepung", "Standar", 12000, 19, "kg", 5],
    ["SM019", "Tepung Tapioka 500 gr", "Tepung", "", 7000, 16, "pcs", 5],
    ["SM020", "Tepung Beras 500 gr", "Tepung", "", 8000, 14, "pcs", 5],
    ["SM021", "Mi Instan Goreng", "Mi Instan", "", 3500, 80, "pcs", 20],
    ["SM022", "Mi Instan Kuah Ayam Bawang", "Mi Instan", "", 3500, 75, "pcs", 20],
    ["SM023", "Mi Instan 1 Dus", "Mi Instan", "", 108000, 8, "dus", 2],
    ["SM024", "Garam Halus 500 gr", "Bumbu", "", 5000, 32, "pcs", 8],
    ["SM025", "Kecap Manis 600 ml", "Bumbu", "", 18000, 15, "botol", 5],
    ["SM026", "Saus Sambal Botol", "Bumbu", "", 12000, 14, "botol", 5],
    ["SM027", "Merica Bubuk  sachet", "Bumbu", "", 2000, 45, "pcs", 10],
    ["SM028", "Kaldu Bubuk  sachet", "Bumbu", "", 1000, 60, "pcs", 15],
    ["SM029", "Kopi Bubuk Sachet", "Minuman", "", 2000, 65, "pcs", 15],
    ["SM030", "Teh Celup 25 kantong", "Minuman", "", 8000, 27, "box", 8],
    ["SM031", "Air Mineral 600 ml", "Minuman", "", 3000, 48, "botol", 12],
    ["SM032", "Air Mineral 1,5 L", "Minuman", "", 5000, 30, "botol", 8],
    ["SM033", "Air Mineral 1 Dus (24 botol)", "Minuman", "", 48000, 10, "dus", 3],
    ["SM034", "Susu UHT 1 L", "Minuman", "", 18000, 12, "kotak", 4],
    ["SM035", "Susu Kental Manis 370 gr", "Minuman", "", 13000, 14, "kaleng", 4],
    ["SM036", "Sabun Mandi Batang", "Produk Rumah Tangga", "", 4500, 35, "pcs", 10],
    ["SM037", "Deterjen Bubuk 800 gr", "Produk Rumah Tangga", "", 16000, 18, "pcs", 5],
    ["SM038", "Sabun Cuci Piring 700 ml", "Produk Rumah Tangga", "", 14000, 16, "botol", 5],
    ["SM039", "Pasta Gigi 190 gr", "Produk Rumah Tangga", "", 15000, 13, "pcs", 4],
    ["SM040", "Tisu Wajah 250 sheet", "Produk Rumah Tangga", "", 12000, 20, "pack", 5],
    ["SM041", "Kecap Asin Botol", "Bumbu", "", 11000, 10, "botol", 3],
    ["SM042", "Margarin 200 gr", "Makanan", "", 7000, 18, "pcs", 5],
    ["SM043", "Sarden Kaleng 155 gr", "Makanan", "", 12000, 12, "kaleng", 4],
    ["SM044", "Biskuit 1 pack", "Makanan", "", 9000, 22, "pack", 5],
    ["SM045", "Kecap Manis 1 Dus", "Bumbu", "", 195000, 4, "dus", 2]
  ];

  const makeId = () => "PRD-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();

  function read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : fallback;
    } catch (error) {
      return fallback;
    }
  }

  // Tambahkan produk contoh yang belum ada tanpa menghapus data produk pengguna.
  const savedProducts = read(KEYS.products, null);
  const starterProducts = seed.map((item) => ({
    id: item[0],
    name: item[1],
    category: item[2],
    tier: item[3],
    price: item[4],
    stock: item[5],
    unit: item[6],
    minimum: item[7],
    image: imageByProduct[item[0]] || imageByCategory[item[2]] || imageByCategory.Lainnya
  }));

  let products = starterProducts;
  if (savedProducts) {
    const savedIds = new Set(savedProducts.map((product) => product.id));
    products = [...savedProducts, ...starterProducts.filter((product) => !savedIds.has(product.id))];
  }
  // Perbarui gambar produk yang sudah tersimpan berdasarkan ID.
  products = products.map((product) => ({
      ...product,
      image: imageByProduct[product.id] || product.image
  }));
  localStorage.setItem(KEYS.products, JSON.stringify(products));

  const sales = read(KEYS.sales, []);
  localStorage.setItem(KEYS.sales, JSON.stringify(sales));

  const Store = {
    imageByCategory,
    makeId,
    getProducts() {
      return read(KEYS.products, []);
    },
    saveProducts(items) {
      localStorage.setItem(KEYS.products, JSON.stringify(items));
    },
    getSales() {
      return read(KEYS.sales, []);
    },
    saveSales(items) {
      localStorage.setItem(KEYS.sales, JSON.stringify(items));
    },
    money(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
      }).format(Number(value) || 0);
    },
    escape(value) {
      return String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]);
    },
    tierClass(tier) {
      return tier ? "tier-" + tier.toLowerCase() : "tier-none";
    },
    notify(message) {
      const toast = document.getElementById("toast");
      if (!toast) {
        alert(message);
        return;
      }
      toast.textContent = message;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2600);
    }
  };

  window.SembakoStore = Store;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    const closeMenu = () => {
      sidebar?.classList.remove("open");
      overlay?.classList.remove("show");
    };

    toggle?.addEventListener("click", () => {
      sidebar?.classList.toggle("open");
      overlay?.classList.toggle("show");
    });
    overlay?.addEventListener("click", closeMenu);
  });
})();
