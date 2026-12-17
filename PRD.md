# PRD — Catatan Keuangan Pribadi

## 1. Deskripsi Proyek
Catatan Keuangan Pribadi adalah aplikasi berbasis web untuk membantu pengguna mencatat dan mengelola pemasukan serta pengeluaran sehari-hari secara sederhana.

## 2. Tujuan
- Memudahkan pencatatan pemasukan dan pengeluaran.
- Menampilkan saldo secara otomatis.
- Membantu pengguna memantau kondisi keuangan.
- Menyimpan data transaksi agar tidak hilang ketika halaman dimuat ulang.

## 3. Target Pengguna
Individu yang ingin mengelola keuangan pribadi secara mandiri.

## 4. Fitur Utama

### Iterasi 1 — Form Transaksi dan Saldo
- Menambahkan transaksi pemasukan dan pengeluaran.
- Mengisi deskripsi, kategori, nominal, dan tanggal.
- Menghitung saldo otomatis.
- Memvalidasi data sebelum disimpan.

### Iterasi 2 — Riwayat dan Filter
- Menampilkan daftar transaksi.
- Menghapus transaksi.
- Mencari transaksi berdasarkan deskripsi.
- Memfilter transaksi berdasarkan jenisnya.

### Iterasi 3 — Ringkasan Keuangan
- Menampilkan total pemasukan.
- Menampilkan total pengeluaran.
- Menampilkan saldo akhir.
- Menampilkan ringkasan transaksi berdasarkan kategori.

## 5. Struktur Data

Setiap transaksi menggunakan struktur berikut:

```json
{
  "id": 1734230000000,
  "description": "Gaji bulanan",
  "type": "Pemasukan",
  "category": "Gaji",
  "amount": 5000000,
  "date": "2026-12-17"
}
```

Keterangan:
- `id`: identitas unik transaksi.
- `description`: deskripsi transaksi.
- `type`: jenis transaksi.
- `category`: kategori transaksi.
- `amount`: nominal transaksi.
- `date`: tanggal transaksi.

## 6. Penyimpanan Data
Data transaksi disimpan menggunakan browser `localStorage` dengan nama key:

`catatan-keuangan-transactions`

## 7. Aturan Perhitungan
- Total pemasukan = jumlah seluruh transaksi pemasukan.
- Total pengeluaran = jumlah seluruh transaksi pengeluaran.
- Saldo akhir = total pemasukan dikurangi total pengeluaran.

## 8. Kriteria Penerimaan
- Pengguna dapat menambahkan transaksi dengan data lengkap.
- Nominal transaksi harus lebih besar dari nol.
- Deskripsi, kategori, dan tanggal wajib diisi.
- Saldo berubah otomatis setelah transaksi ditambahkan atau dihapus.
- Riwayat transaksi dapat dicari dan difilter.
- Data tetap tersedia setelah halaman dimuat ulang.
- Ringkasan keuangan menampilkan perhitungan yang benar.
- Aplikasi dapat dijalankan dan melalui proses `npm run build` tanpa error.

## 9. Teknologi
- React
- JavaScript
- Vite
- CSS
- Browser LocalStorage
- Git dan GitHub
- Vercel untuk deployment