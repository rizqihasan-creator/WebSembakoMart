/* Menampilkan ringkasan data toko pada halaman Dashboard. */
document.addEventListener("DOMContentLoaded", () => {
  const Store = window.SembakoStore;
  const products = Store.getProducts();
  const sales = Store.getSales();

  document.getElementById("statProducts").textContent = products.length;
  document.getElementById("statStock").textContent = products
    .reduce((total, product) => total + Number(product.stock || 0), 0)
    .toLocaleString("id-ID");
  document.getElementById("statTransactions").textContent = sales.length;
  document.getElementById("statRevenue").textContent = Store.money(
    sales.reduce((total, transaction) => total + Number(transaction.total || 0), 0)
  );

  const lowStockProducts = products
    .filter((product) => Number(product.stock) <= Number(product.minimum))
    .sort((a, b) => a.stock - b.stock);

  document.getElementById("lowStockBody").innerHTML = lowStockProducts.length
    ? lowStockProducts.slice(0, 7).map((product) => `
      <tr>
        <td>
          <div class="table-product">
            <img
              src="${Store.escape(product.image)}"
              alt="${Store.escape(product.name)}"
              onerror="this.onerror=null;this.src='${Store.imageByCategory.Lainnya}'"
            >
            <span>${Store.escape(product.name)}</span>
          </div>
        </td>
        <td>${product.stock} ${Store.escape(product.unit)}</td>
        <td><span class="badge badge-danger">Menipis</span></td>
      </tr>
    `).join("")
    : '<tr><td colspan="3" class="muted center">Semua stok masih aman.</td></tr>';

  const recentTransactions = [...sales]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  document.getElementById("recentTransactions").innerHTML = recentTransactions.length
    ? recentTransactions.map((transaction) => `
      <div class="recent-item">
        <div class="recent-icon">✓</div>
        <div class="recent-info">
          <b>${Store.escape(transaction.id)}</b>
          <small>${new Date(transaction.date).toLocaleString("id-ID")}</small>
        </div>
        <strong>${Store.money(transaction.total)}</strong>
      </div>
    `).join("")
    : '<div class="empty-state">Belum ada transaksi penjualan.</div>';
});
