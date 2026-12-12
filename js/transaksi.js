/* Logika kasir: pilih produk, kelola keranjang, dan simpan transaksi. */
document.addEventListener("DOMContentLoaded", () => {
  const Store = window.SembakoStore;
  let cart = [];

  const productsContainer = document.getElementById("posProducts");
  const cartContainer = document.getElementById("cartItems");
  const paymentInput = document.getElementById("paymentAmount");

  const getTotal = () => cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  function renderProducts() {
    const keyword = document.getElementById("searchPOS").value.toLowerCase();
    const category = document.getElementById("posCategory").value;
    let products = Store.getProducts().filter((product) => product.stock > 0);

    if (keyword) {
      products = products.filter((product) => product.name.toLowerCase().includes(keyword));
    }
    if (category) {
      products = products.filter((product) => product.category === category);
    }

    productsContainer.innerHTML = products.length
      ? products.map((product) => `
        <button class="pos-product" data-add="${product.id}">
          <img
            src="${Store.escape(product.image)}"
            alt="${Store.escape(product.name)}"
            onerror="this.onerror=null;this.src='${Store.imageByCategory.Lainnya}'"
          >
          <span class="pos-product-info">
            <b>${Store.escape(product.name)}</b>
            <small>${Store.escape(product.category)} · ${Store.escape(product.tier || "Umum")}</small>
            <strong>${Store.money(product.price)}</strong>
            <small class="${product.stock <= product.minimum ? "stock-low" : "stock-ok"}">
              Stok ${product.stock} ${Store.escape(product.unit)}
            </small>
          </span>
        </button>
      `).join("")
      : '<div class="empty-state">Produk tidak tersedia atau tidak ditemukan.</div>';

    const categorySelect = document.getElementById("posCategory");
    const selectedCategory = categorySelect.value;
    const categories = [...new Set(Store.getProducts().map((product) => product.category))].sort();
    categorySelect.innerHTML = '<option value="">Semua kategori</option>' +
      categories.map((item) => `<option value="${Store.escape(item)}">${Store.escape(item)}</option>`).join("");
    categorySelect.value = selectedCategory;
  }

  function renderCart() {
    cartContainer.innerHTML = cart.length
      ? cart.map((item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <b>${Store.escape(item.name)}</b>
            <small>${Store.money(item.price)} / unit</small>
            <strong>${Store.money(item.price * item.qty)}</strong>
          </div>
          <div class="qty-control">
            <button data-minus="${item.id}" aria-label="Kurangi">−</button>
            <span>${item.qty}</span>
            <button data-plus="${item.id}" aria-label="Tambah">＋</button>
            <button class="remove-item" data-remove="${item.id}" aria-label="Hapus">×</button>
          </div>
        </div>
      `).join("")
      : '<div class="empty-state">Keranjang masih kosong.</div>';

    document.getElementById("cartCount").textContent =
      cart.reduce((total, item) => total + item.qty, 0) + " item dipilih";
    document.getElementById("cartSubtotal").textContent = Store.money(getTotal());
    document.getElementById("cartTotal").textContent = Store.money(getTotal());
    updateChange();
  }

  function updateChange() {
    const paid = Number(paymentInput.value) || 0;
    const total = getTotal();
    const change = Math.max(0, paid - total);
    const hint = document.getElementById("paymentHint");

    document.getElementById("changeAmount").textContent = Store.money(change);
    hint.textContent = paid < total
      ? "Pembayaran kurang dari total belanja."
      : total === 0
        ? "Tambahkan produk ke keranjang."
        : "Pembayaran mencukupi.";
    hint.className = "form-hint " + (paid >= total && total > 0 ? "success-text" : "");
  }

  productsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;

    const product = Store.getProducts().find((item) => item.id === button.dataset.add);
    if (!product) return;

    const cartItem = cart.find((item) => item.id === product.id);
    if (cartItem) {
      if (cartItem.qty >= product.stock) {
        Store.notify("Jumlah melebihi stok tersedia.");
        return;
      }
      cartItem.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    renderCart();
  });

  cartContainer.addEventListener("click", (event) => {
    const plusButton = event.target.closest("[data-plus]");
    const minusButton = event.target.closest("[data-minus]");
    const removeButton = event.target.closest("[data-remove]");

    if (plusButton) {
      const item = cart.find((entry) => entry.id === plusButton.dataset.plus);
      const product = Store.getProducts().find((entry) => entry.id === item.id);
      if (item.qty < product.stock) item.qty += 1;
      else Store.notify("Stok tidak mencukupi.");
    }

    if (minusButton) {
      const item = cart.find((entry) => entry.id === minusButton.dataset.minus);
      item.qty -= 1;
      if (item.qty <= 0) cart = cart.filter((entry) => entry.id !== item.id);
    }

    if (removeButton) {
      cart = cart.filter((entry) => entry.id !== removeButton.dataset.remove);
    }
    renderCart();
  });

  document.getElementById("searchPOS").addEventListener("input", renderProducts);
  document.getElementById("posCategory").addEventListener("change", renderProducts);
  paymentInput.addEventListener("input", updateChange);

  document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    paymentInput.value = "";
    renderCart();
  });

  document.getElementById("processSale").addEventListener("click", () => {
    if (!cart.length) {
      Store.notify("Keranjang masih kosong.");
      return;
    }

    const total = getTotal();
    const paid = Number(paymentInput.value);
    if (!Number.isFinite(paid) || paid < total) {
      Store.notify("Pembayaran belum mencukupi.");
      return;
    }

    const currentProducts = Store.getProducts();
    for (const item of cart) {
      const product = currentProducts.find((entry) => entry.id === item.id);
      if (!product || product.stock < item.qty) {
        Store.notify(`Stok ${item.name} tidak mencukupi. Perbarui keranjang.`);
        return;
      }
    }

    const date = new Date().toISOString();
    const id = "TRX-" + Date.now().toString().slice(-8);
    const transaction = {
      id,
      date,
      items: cart.map((item) => ({
        productId: item.id,
        name: item.name,
        category: item.category,
        tier: item.tier,
        price: item.price,
        qty: item.qty,
        unit: item.unit,
        subtotal: item.price * item.qty
      })),
      total,
      paid,
      change: paid - total
    };

    const updatedProducts = currentProducts.map((product) => {
      const cartItem = cart.find((item) => item.id === product.id);
      return cartItem ? { ...product, stock: product.stock - cartItem.qty } : product;
    });

    Store.saveProducts(updatedProducts);
    Store.saveSales([...Store.getSales(), transaction]);
    cart = [];
    paymentInput.value = "";
    renderCart();
    renderProducts();
    Store.notify(`Transaksi ${id} berhasil disimpan!`);
  });

  renderProducts();
  renderCart();
});
