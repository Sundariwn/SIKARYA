-- ============================================================
-- PERBAIKAN DATA db_kp  (jalankan di phpMyAdmin > db_kp > tab SQL)
-- Urutan: LANGKAH 0 (cadangan) -> 1 (cek) -> 2 (rapikan) -> 3 (hapus, bila perlu)
-- ============================================================
USE db_kp;

-- LANGKAH 0: cadangkan dulu (phpMyAdmin > Export > Quick > SQL), jangan lewati.

-- LANGKAH 1: CEK. Aset apa saja yang masih ada di tabel (inilah sumber daftar "Jenis Infrastruktur").
SELECT nama_barang, COUNT(*) AS jumlah
FROM aset GROUP BY nama_barang ORDER BY nama_barang;

-- Aset yang kamu anggap sudah dihapus. Kalau baris muncul di sini, berarti MASIH ADA di tabel.
SELECT id, no, nama_barang, lokasi, kecamatan
FROM aset
WHERE nama_barang LIKE '%Laboratorium%'
   OR nama_barang LIKE '%Dengan Pompa%'
   OR nama_barang LIKE '%Distribusi%';

-- LANGKAH 2: RAPIKAN penulisan nama (spasi ganda, huruf besar/kecil).
UPDATE aset
SET nama_barang = REPLACE(REPLACE(REPLACE(TRIM(nama_barang), '  ', ' '), '  ', ' '), '  ', ' ');

UPDATE aset SET nama_barang = 'Parit Beton'      WHERE LOWER(nama_barang) = 'parit beton';
UPDATE aset SET nama_barang = 'Saluran Drainase' WHERE LOWER(nama_barang) IN ('saluran drainase', 'saluran drainage');

-- LANGKAH 3: HAPUS aset yang memang tidak dipakai.
-- Ganti angka di dalam kurung dengan kolom id dari hasil LANGKAH 1, lalu hapus tanda "-- " di depan DELETE.
-- DELETE FROM aset WHERE id IN (0);

-- LANGKAH 4: periksa hasil akhir (harus tidak ada nama kembar).
SELECT nama_barang, COUNT(*) AS jumlah
FROM aset GROUP BY nama_barang ORDER BY nama_barang;
