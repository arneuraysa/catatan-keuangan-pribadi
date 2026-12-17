# RULES — Catatan Keuangan Pribadi

## 1. Aturan Teknologi
- Gunakan React dan JavaScript.
- Gunakan ekstensi `.jsx` untuk komponen React.
- Gunakan CSS biasa untuk styling.
- Jangan menambahkan library atau package baru tanpa persetujuan.

## 2. Struktur Kode
- Simpan komponen tambahan di folder `src/components`.
- Gunakan nama komponen yang jelas dan mudah dipahami.
- Pisahkan komponen berdasarkan fungsinya.
- Hindari pengulangan kode yang tidak diperlukan.

## 3. Aturan Data
- Gunakan struktur data sesuai PRD.md.
- Gunakan nama properti `id`, `description`, `type`, `category`, `amount`, dan `date`.
- Jenis transaksi hanya `Pemasukan` atau `Pengeluaran`.
- Simpan transaksi menggunakan localStorage dengan key `catatan-keuangan-transactions`.

## 4. Aturan Perhitungan
- Saldo dihitung dari total pemasukan dikurangi total pengeluaran.
- Nominal transaksi harus berupa angka lebih besar dari nol.
- Perhitungan harus diperbarui setiap data transaksi berubah.
- Gunakan format mata uang Rupiah (IDR).

## 5. Aturan React
- Gunakan functional components dan React Hooks.
- Jangan mengubah state secara langsung.
- Gunakan pembaruan state secara immutable.
- Validasi input sebelum menyimpan transaksi.
- Hindari penggunaan `eval()`.

## 6. Aturan Tampilan
- Buat tampilan sederhana, rapi, dan responsif.
- Pastikan teks mudah dibaca.
- Gunakan warna yang konsisten.
- Pastikan aplikasi nyaman digunakan melalui desktop maupun perangkat mobile.

## 7. Aturan Git
- Gunakan branch terpisah untuk setiap fitur.
- Gunakan nama branch yang menjelaskan fitur.
- Buat commit dengan pesan yang jelas.
- Setiap fitur harus melalui Pull Request sebelum digabungkan ke branch main.
- Lakukan pemeriksaan perubahan sebelum merge.

## 8. Pemeriksaan Kualitas
- Jalankan `npm run build` setelah menyelesaikan fitur.
- Perbaiki seluruh error sebelum melakukan merge.
- Pastikan tidak ada konflik Git yang belum diselesaikan.
- Pastikan fitur yang sudah dibuat berjalan sesuai PRD.md.