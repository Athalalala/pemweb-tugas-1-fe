# Daftar Produk (Frontend)

Frontend vanilla HTML/CSS/JS yang mengonsumsi API daftar produk dari repository BE (`pemweb-tugas-1-be`).

## Menjalankan

1. Jalankan BE terlebih dahulu di `http://localhost:3000`:
   ```bash
   cd pemweb-tugas-1-be
   npm install
   npm start
   ```
2. Jalankan FE:
   ```bash
   cd pemweb-tugas-1-fe
   npm start
   ```
3. Buka `http://localhost:5173`.

Jika BE berjalan di alamat lain, tambahkan query parameter `?api=<URL-BE>`, misalnya `http://localhost:5173/?api=http://localhost:4000`.

## Endpoint yang Digunakan

| Aksi di FE | Request ke BE | Status |
| --- | --- | --- |
| Memuat daftar produk | `GET /products` | 200 |
| Menampilkan detail produk | `GET /products/:id` | 200 / 404 |
| Menambahkan produk lewat form | `POST /products` | 201 / 400 |

## Bukti Pengujian

| Skenario | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|
| Membuka `http://localhost:5173` saat BE aktif | Halaman daftar produk tampil berisi Buku dan Pulpen | Sesuai |
| Mengisi form `Penggaris` / `3500` lalu klik Simpan Produk | `POST /products` → 201, produk baru muncul di daftar | Sesuai |
| Mengklik "Lihat Detail" pada produk id 1 | `GET /products/1` → 200, detail Buku ditampilkan | Sesuai |
| Memanggil `GET /products/999` ke BE saat FE aktif | 404 dan pesan JSON "Produk tidak ditemukan", ditampilkan pada status detail | Sesuai |

Pengujian integrasi dilakukan dengan menjalankan BE dan FE bersamaan, lalu memverifikasi response API (`GET /products`, `GET /products/1`, `GET /products/999`, `POST /products`) serta tampilan yang diperbarui tanpa reload manual.
