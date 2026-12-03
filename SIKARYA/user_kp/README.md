# SIKARYA Pasca Banjir — Sistem Informasi Kerusakan Infrastruktur

Aplikasi informasi kerusakan infrastruktur pascabanjir Dinas PUPR Kabupaten Aceh Tamiang.

## Menjalankan aplikasi

1. Pastikan Apache dan MySQL aktif melalui XAMPP.
2. Salin folder `user_kp` ke dalam `C:\xampp\htdocs\`.
3. Pastikan database `db_kp` yang berisi tabel `aset` dan `user` sudah tersedia.
4. Periksa pengaturan koneksi di `api/config.php` jika username/password MySQL berbeda.
5. Buka situs publik melalui `http://localhost/user_kp/public/index.html`.
6. Buka panel admin melalui `http://localhost/user_kp/admin/login.html`.

**Penting:** Jika database `db_kp` sudah berisi data, jangan import ulang file SQL tanpa membuat cadangan terlebih dahulu. Berkas `db_kp/setup_db_kp.sql` berisi perintah `DROP TABLE` yang menghapus tabel lama sebelum membuatnya kembali.

## Struktur data yang digunakan aplikasi

- Tabel `user`: `id`, `nama_lengkap`, `username`, `password`. Password disimpan dalam bentuk hash.
- Tabel `aset`: `id`, `no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`, `foto_kerusakan`, `progres`.
- Kolom `tahun_perolehan` yang mungkin masih ada pada database lama tidak digunakan lagi pada tampilan maupun proses tambah/edit aset.
- Kondisi pascabanjir yang ditampilkan: **Rusak Ringan**, **Rusak Sedang**, dan **Rusak Berat**.

## Perubahan pada revisi ini

- Kolom baru **Progres** (`Belum Ditangani` / `Sedang Ditangani` / `Selesai Ditangani`) pada data aset admin dan publik. Kolom `progres` di database dibuat otomatis oleh API saat pertama kali diakses (atau import `db_kp/setup_db_kp.sql` untuk membuat ulang seluruh database). Data lama otomatis berstatus *Belum Ditangani*.
- Tabel Data Aset admin kini memiliki kolom **Foto** dengan tombol *Lihat Foto*; form edit menampilkan foto saat ini.
- Halaman Data Kerusakan publik memiliki filter Progres.

- Dashboard admin menampilkan tiga tingkat kerusakan dan diagram donat distribusinya.
- Tabel dan formulir aset tidak lagi menampilkan kolom tahun.
- Daftar pengguna membaca kolom yang diperlukan tanpa bergantung pada `created_at`.
- Beranda publik menampilkan lima data kerusakan dengan nomor terbesar terlebih dahulu.
- Halaman Tentang hanya menampilkan kategori Rusak Ringan, Rusak Sedang, dan Rusak Berat.

## Catatan

Aplikasi menggunakan HTML, CSS, JavaScript `fetch()`, dan PHP API. Jalankan melalui Apache/XAMPP; jangan membuka file HTML dengan klik ganda dari File Explorer karena endpoint PHP tidak akan berjalan.
