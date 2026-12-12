/* Logika halaman Data Produk: tambah, edit, hapus, cari, dan filter. */
document.addEventListener("DOMContentLoaded", () => {
  const Store = window.SembakoStore;
  const grid = document.getElementById("productGrid");
  const modal = document.getElementById("productModal");
  const form = document.getElementById("productForm");
  const searchInput = document.getElementById("searchProduct");

  const fields = {
    id: document.getElementById("productId"),
    name: document.getElementById("productName"),
    category: document.getElementById("productCategory"),
    tier: document.getElementById("productTier"),
    price: document.getElementById("productPrice"),
    stock: document.getElementById("productStock"),
    unit: document.getElementById("productUnit"),
    minimum: document.getElementById("productMinimum"),
    image: document.getElementById("productImage")
  };

  function openModal() {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    fields.name.focus();
  }

  function closeModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    form.reset();
    fields.id.value = "";
    fields.minimum.value = 5;
    document.getElementById("modalTitle").textContent = "Tambah Produk";
  }

  function render() {
    let products = Store.getProducts();
    const category = document.getElementById("categoryFilter").value;
    const tier = document.getElementById("tierFilter").value;
    const sort = document.getElementById("sortProducts").value;
    const keyword = searchInput.value.trim().toLowerCase();

    if (category) {
      products = products.filter((product) => product.category === category);
    }
    if (tier === "none") {
      products = products.filter((product) => !product.tier);
    } else if (tier) {
      products = products.filter((product) => product.tier === tier);
    }
    if (keyword) {
      products = products.filter((product) =>
        product.name.toLowerCase().includes(keyword)
      );
    }

    const sorters = {
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      stockAsc: (a, b) => a.stock - b.stock,
      stockDesc: (a, b) => b.stock - a.stock,
      name: (a, b) => a.name.localeCompare(b.name, "id")
    };
    products.sort(sorters[sort] || sorters.name);

    grid.innerHTML = products.length
      ? products.map((product) => `
        <article class="product-card">
          <div class="product-image">
            <img
              src="${Store.escape(product.image)}"
              alt="${Store.escape(product.name)}"
              onerror="this.onerror=null;this.src='${Store.imageByCategory.Lainnya}'"
            >
            <span class="badge ${Store.tierClass(product.tier)}">
              ${Store.escape(product.tier || "Umum")}
            </span>
          </div>
          <div class="product-card-body">
            <span class="category-label">${Store.escape(product.category)}</span>
            <h3>${Store.escape(product.name)}</h3>
            <strong class="product-price">${Store.money(product.price)}</strong>
            <div class="product-meta">
              <span>Stok: <b>${product.stock} ${Store.escape(product.unit)}</b></span>
              <span class="${product.stock <= product.minimum ? "stock-low" : "stock-ok"}">
                ${product.stock <= product.minimum ? "Stok menipis" : "Stok aman"}
              </span>
            </div>
            <div class="card-actions">
              <button class="btn btn-light btn-small" data-edit="${product.id}">Edit</button>
              <button class="btn btn-danger-light btn-small" data-delete="${product.id}">Hapus</button>
            </div>
          </div>
        </article>
      `).join("")
      : '<div class="empty-state">Produk tidak ditemukan. Coba ubah kata kunci atau filter.</div>';

    // Isi pilihan kategori berdasarkan kategori produk yang tersedia.
    const categorySelect = document.getElementById("categoryFilter");
    const selectedCategory = categorySelect.value;
    const categories = [...new Set(Store.getProducts().map((item) => item.category))].sort();
    categorySelect.innerHTML = '<option value="">Semua kategori</option>' +
      categories.map((item) => `<option value="${Store.escape(item)}">${Store.escape(item)}</option>`).join("");
    categorySelect.value = selectedCategory;
  }

  document.getElementById("addProductBtn").addEventListener("click", openModal);
  document.getElementById("closeModal").addEventListener("click", closeModal);
  document.getElementById("cancelModal").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  ["categoryFilter", "tierFilter", "sortProducts"].forEach((id) => {
    document.getElementById(id).addEventListener("change", render);
  });
  searchInput.addEventListener("input", render);

  grid.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
      const product = Store.getProducts().find((item) => item.id === editButton.dataset.edit);
      if (!product) return;

      fields.id.value = product.id;
      fields.name.value = product.name;
      fields.category.value = product.category;
      fields.tier.value = product.tier || "";
      fields.price.value = product.price;
      fields.stock.value = product.stock;
      fields.unit.value = product.unit;
      fields.minimum.value = product.minimum;
      fields.image.value = product.image || "";
      document.getElementById("modalTitle").textContent = "Edit Produk";
      openModal();
    }

    if (deleteButton) {
      const id = deleteButton.dataset.delete;
      const product = Store.getProducts().find((item) => item.id === id);
      if (!product) return;

      if (confirm(`Hapus produk "${product.name}"?`)) {
        Store.saveProducts(Store.getProducts().filter((item) => item.id !== id));
        render();
        Store.notify("Produk berhasil dihapus.");
      }
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = fields.name.value.trim();
    const price = Number(fields.price.value);
    const stock = Number(fields.stock.value);
    const minimum = Number(fields.minimum.value);
    const unit = fields.unit.value.trim();

    if (!name || !unit || !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0 ||
        !Number.isInteger(minimum) || minimum < 0) {
      alert("Periksa kembali nama, harga, stok, satuan, dan batas stok.");
      return;
    }

    const items = Store.getProducts();
    const id = fields.id.value || Store.makeId();
    const product = {
      id,
      name,
      category: fields.category.value,
      tier: fields.tier.value,
      price,
      stock,
      unit,
      minimum,
      // Path lokal contoh: assets/products/beras-premium.jpg
      image: fields.image.value.trim() || Store.imageByCategory[fields.category.value] || Store.imageByCategory.Lainnya
    };

    const alreadyExists = items.some((item) => item.id === id);
    const updatedItems = alreadyExists
      ? items.map((item) => item.id === id ? product : item)
      : [...items, product];

    Store.saveProducts(updatedItems);
    closeModal();
    render();
    Store.notify(alreadyExists ? "Produk berhasil diperbarui." : "Produk berhasil ditambahkan.");
  });

  render();
});
