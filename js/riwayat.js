/* Logika pencarian, filter, detail, dan penghapusan riwayat transaksi. */
document.addEventListener("DOMContentLoaded", () => {
  const Store = window.SembakoStore;
  const tableBody = document.getElementById("historyBody");
  const emptyState = document.getElementById("historyEmpty");
  const modal = document.getElementById("detailModal");

  function render() {
    const keyword = document.getElementById("searchHistory").value.toLowerCase();
    const dateFrom = document.getElementById("dateFrom").value;
    const dateTo = document.getElementById("dateTo").value;

    let transactions = [...Store.getSales()].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    transactions = transactions.filter((transaction) => {
      const day = transaction.date.slice(0, 10);
      const productNames = transaction.items.map((item) => item.name).join(" ");
      const searchableText = `${transaction.id} ${productNames}`.toLowerCase();

      return (!keyword || searchableText.includes(keyword)) &&
        (!dateFrom || day >= dateFrom) &&
        (!dateTo || day <= dateTo);
    });

    tableBody.innerHTML = transactions.map((transaction) => `
      <tr>
        <td><b>${Store.escape(transaction.id)}</b></td>
        <td>${new Date(transaction.date).toLocaleString("id-ID")}</td>
        <td>
          ${transaction.items.reduce((total, item) => total + item.qty, 0)} item ·
          ${Store.escape(transaction.items.slice(0, 2).map((item) => item.name).join(", "))}
          ${transaction.items.length > 2 ? "…" : ""}
        </td>
        <td><b>${Store.money(transaction.total)}</b></td>
        <td>${Store.money(transaction.paid)}</td>
        <td>${Store.money(transaction.change)}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-light btn-small" data-detail="${transaction.id}">Detail</button>
            <button class="btn btn-danger-light btn-small" data-delete="${transaction.id}">Hapus</button>
          </div>
        </td>
      </tr>
    `).join("");

    emptyState.hidden = transactions.length > 0;
  }

  function closeDetail() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }

  function showDetail(id) {
    const transaction = Store.getSales().find((item) => item.id === id);
    if (!transaction) return;

    document.getElementById("detailContent").innerHTML = `
      <div class="detail-meta">
        <div><small>Nomor transaksi</small><b>${Store.escape(transaction.id)}</b></div>
        <div><small>Tanggal</small><b>${new Date(transaction.date).toLocaleString("id-ID")}</b></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Produk</th><th>Harga</th><th>Jumlah</th><th>Subtotal</th></tr>
          </thead>
          <tbody>
            ${transaction.items.map((item) => `
              <tr>
                <td>
                  ${Store.escape(item.name)}
                  ${item.tier ? `<span class="badge ${Store.tierClass(item.tier)}">${Store.escape(item.tier)}</span>` : ""}
                </td>
                <td>${Store.money(item.price)}</td>
                <td>${item.qty} ${Store.escape(item.unit)}</td>
                <td>${Store.money(item.subtotal)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <div class="detail-totals">
        <div><span>Total belanja</span><b>${Store.money(transaction.total)}</b></div>
        <div><span>Pembayaran</span><b>${Store.money(transaction.paid)}</b></div>
        <div><span>Kembalian</span><b>${Store.money(transaction.change)}</b></div>
      </div>
    `;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  tableBody.addEventListener("click", (event) => {
    const detailButton = event.target.closest("[data-detail]");
    const deleteButton = event.target.closest("[data-delete]");

    if (detailButton) showDetail(detailButton.dataset.detail);

    if (deleteButton) {
      const id = deleteButton.dataset.delete;
      if (confirm(`Hapus riwayat transaksi ${id}? Stok tidak akan dikembalikan.`)) {
        Store.saveSales(Store.getSales().filter((item) => item.id !== id));
        render();
      }
    }
  });

  ["searchHistory", "dateFrom", "dateTo"].forEach((id) => {
    const eventName = id === "searchHistory" ? "input" : "change";
    document.getElementById(id).addEventListener(eventName, render);
  });

  document.getElementById("resetHistoryFilter").addEventListener("click", () => {
    document.getElementById("searchHistory").value = "";
    document.getElementById("dateFrom").value = "";
    document.getElementById("dateTo").value = "";
    render();
  });

  document.getElementById("closeDetail").addEventListener("click", closeDetail);
  document.getElementById("closeDetailBottom").addEventListener("click", closeDetail);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeDetail();
  });

  render();
});
