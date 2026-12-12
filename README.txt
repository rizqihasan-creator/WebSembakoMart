SEMBAKOMART - INVENTORY & SALES MANAGEMENT

CARA MENJALANKAN
1. Ekstrak folder sembako-mart.
2. Buka index.html menggunakan Chrome, Edge, atau Firefox.
3. Pastikan internet aktif untuk Google Fonts, jQuery, dan gambar bawaan Unsplash.
4. Data produk dan transaksi disimpan di LocalStorage browser/perangkat yang sama.

FITUR
- Dashboard ringkasan produk, stok, transaksi, dan pendapatan.
- Data Produk: tambah, edit, hapus, cari, filter, dan urutkan produk.
- Transaksi: keranjang, pembayaran, dan kembalian otomatis.
- Riwayat Penjualan: pencarian, filter tanggal, dan detail transaksi.
- Katalog awal berisi 45 produk sembako dan kebutuhan rumah tangga.

CARA MEMASANG FOTO PRODUK SENDIRI
1. Masuk ke folder assets/products/.
2. Salin foto produk ke folder tersebut. Contoh: beras-premium.jpg.
3. Buka halaman Data Produk, lalu klik Tambah Produk atau Edit.
4. Isi kolom URL gambar dengan path relatif: assets/products/beras-premium.jpg
5. Simpan. Foto akan tampil pada kartu produk dan pilihan transaksi.

CATATAN
- Harga dan stok awal hanyalah contoh; silakan sesuaikan melalui menu Data Produk.
- Produk dengan tingkatan Ekonomis/Standar/Premium tetap dipisah sebagai varian.
- Produk tanpa tingkatan seperti air mineral per botol/dus juga tersedia.
- Produk contoh baru akan ditambahkan otomatis tanpa menghapus produk buatan pengguna.
- Data LocalStorage tidak otomatis tersinkron ke perangkat atau browser lain.
- jQuery digunakan untuk pencarian langsung di halaman Data Produk.

FILE UTAMA
- index.html       : Dashboard
- produk.html      : Data Produk
- transaksi.html   : Kasir / Point of Sale
- riwayat.html     : Riwayat dan detail transaksi
- js/data.js       : Data awal, LocalStorage, dan helper
- js/*.js          : Logika tiap halaman
- css/style.css    : Tampilan dan layout responsif
- assets/products/ : Tempat menyimpan foto produk sendiri
