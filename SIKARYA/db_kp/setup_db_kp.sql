-- ============================================================
-- SETUP DATABASE db_kp (tabel user + aset, sudah termasuk kolom
-- foto_kerusakan dan progres). Import lewat phpMyAdmin > tab Import.
-- Aman dijalankan pada database kosong / tabel belum ada.
-- ============================================================
CREATE DATABASE IF NOT EXISTS `db_kp` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `db_kp`;

DROP TABLE IF EXISTS `aset`;
DROP TABLE IF EXISTS `user`;

CREATE TABLE `user` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama_lengkap` VARCHAR(100) NOT NULL,
  `username` VARCHAR(50) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `aset` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `no` INT NOT NULL,
  `nama_barang` VARCHAR(255) NOT NULL,
  `lokasi` VARCHAR(500) DEFAULT NULL,
  `kecamatan` VARCHAR(100) DEFAULT NULL,
  `kondisi_sebelum_banjir` VARCHAR(30) DEFAULT NULL,
  `kondisi_setelah_banjir` VARCHAR(30) DEFAULT NULL,
  `foto_kerusakan` VARCHAR(255) DEFAULT NULL,
  `progres` VARCHAR(30) NOT NULL DEFAULT 'Belum Ditangani',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Akun admin (password dipulihkan dari file user.ibd Anda, sudah berupa hash)
INSERT INTO `user` (`nama_lengkap`, `username`, `password`) VALUES
('Administrator', 'admin', '$2y$10$632FnWW.KjcOClPco/xQO.F4aXRNGZ5QjbQ5pkMC4pD4Q0G32ZfjW');

INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('1', 'Tangki Septik', 'Kampung Cinta Raja Kec. Bendahara ', 'Bendahara', 'Rusak Sedang', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('2', 'Sumur Bor', 'Sumur Bor Mesjid Hidayatul Islamiah Kp. Teluk Kepayang', 'Bendahara', 'Rusak Sedang', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('3', 'Saluran Drainase', 'Desa Seunebok Aceh Kec.Bendahara', 'Bendahara', 'Rusak Sedang', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('4', 'Saluran Drainase', ' Lr. IV Desa Marlempang Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('5', 'Saluran Drainase', 'Dsn.Geregak Abadi Desa Bandar Baru Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('6', 'Saluran Drainase', 'Desa Seunebok Aceh Kec.Bendahara', 'Bendahara', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('7', 'Saluran Drainase', 'Desa Tanjung Lipat II Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('8', 'Saluran Drainase', 'Kp.Tengku Tinggi Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('9', 'Saluran Drainase', 'Kp. Seunebok Aceh Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('10', 'Tanggul', 'Peninggian Tanggul Marlempang Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('11', 'Talud', 'Pembangunan Talud Kp. Rantau Pakam Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('12', 'Tanggul', 'Peninggian Tanggul Desa Rantau Pakam Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('13', 'Talud', 'Pembuatan Talud kampung Suka Mulia BD Kec. Bendahara', 'Bendahara', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('14', 'Tanggul', 'Pembangunan Tanggul Marlempang Kec. Bendahara', 'Bendahara', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('15', 'Sumur Bor', 'Ds. Paya Raja Kec. Bendahara', 'Bendahara', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('16', 'Jaringan Induk Distribusi Lain-lain', 'Saluran Drainase Mesjid Sungai Iyu Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('17', 'Rabat Beton', 'Dusun Perdagangan (Lor 2) Kp. Upah', 'Bendahara', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('18', 'Sumur Bor', '-Pompanisasi Untuk Pengairan Sawah 1 Unit Kec. Bendahara', 'Bendahara', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('19', 'Jamban', 'Ds. Upah Rawa Poncong Kec. Bendahara', 'Bendahara', 'Baik', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('20', 'Bangunan Gedung Kantor', 'Komplek perkantoran Kec. Karang baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('21', 'Bangunan Gedung Kantor', 'Desa Terban Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('22', 'Bangunan Gedung Kantor', 'Komplek perkantoran Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('23', 'Bangunan Gedung Laboratorium Permanen', 'Komplek Perkantoran Kec. Karang Baru ', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('24', 'Bangunan Gedung Kantor Permanen', 'Johar Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('25', 'Bangunan Gedung Kantor', 'Desa Johar Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('26', 'Bangunan Gedung Kantor', 'Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('27', 'Bangunan Gedung Kantor', 'Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('28', 'Saluran Drainase', 'DSN. ISTAN DS. TANJUNG KARANG   KEC. KARANG BARU ', 'Karang Baru', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('29', 'Rabat Beton', 'DS. DALAM SEBELUM SEKOLAH TU   KEC. KARANG BARU ', 'Karang Baru', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('30', 'Saluran Drainase', 'DS. TANAH TERBAN KEC. KARANG BARU', 'Karang Baru', 'Baik', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('31', 'Saluran Drainase', 'Dsn. Bundar Kp. Simp IV Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('32', 'Saluran Drainase', 'Dsn. Ampera Kp. Simp. IV Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('33', 'Saluran Drainase', 'Dsn. Damai Kp. Dalam Kec.Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('34', 'Rabat Beton', 'Dusun Bahagia Kampung Dalam Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('35', 'Parit Beton', 'Dusun Damai Kampung Dalam Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('36', 'Saluran Drainase', 'Alur Baung Kec. Karang Baru ', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('37', 'Sumur Resapan', 'Pemasangan Jaringan Instalasi Perpipaan Desa Rantau Panjang - Bane Kec. Karang Baru ', 'Karang Baru', 'Rusak Sedang', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('38', 'Sumur Resapan', 'Desa Rantau Panjang - Bane Kec. Karang Baru', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('39', 'Parit  Beton', 'Alur Lhok Kp. Alue Lhok Kec. Karang Baru (DAK)', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('40', 'Tangki Septik', 'D.I Alur Baung Kp. Alur Baung Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('41', 'Parit  Beton', 'Desa Bundar Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('42', 'Parit  Beton', 'Dusun Bahagia Kp.Rantau Panjang Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('43', 'Parit  Beton', 'Parit Beton Kp. Tupah Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('44', 'Parit  Beton', 'Parit Beton Kampung Menanggini Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('45', 'Parit  Beton', 'Parit Beton Dsn. Rotan Kp. Paya Awe Kec. Karang Baru', 'Karang Baru', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('46', 'Parit Beton', 'Pembuatan Prit Beton Dsn. Batang Meuku, Karang Baru, Medang Ara', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('47', 'Parit Beton', 'Kampung Johar, Karang Baru Johar Kecamatan Karang Baru', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('48', 'Parit Beton', 'Dsn. Makmur, Karang Baru, Alue Lhok', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('49', 'Parit Beton', 'Kampung Paya Awe Kecamatan Karang Baru', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('50', 'Jamban', 'Kampung Paya Tampah Kecamatan Karang Baru', 'Karang Baru', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('51', 'Bangunan Gedung Kantor Permanen', 'Jl. Mayjend Sutoyo No. 2 Kualasimpang Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('52', 'Saluran Drainase', 'Gg. MESJID DS. SRIWIJAYA   KEC. KOTA KUALASIMPANG ', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('53', 'Saluran Drainase', 'Gg. FAJAR TANJUNG RAMBUT BUKIT TEMPURUNG   KEC. KOTA KUALASIMPANG ', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('54', 'Saluran Drainase', 'DSN. AL-IHKSAN DS. KOTA LINTANG BAWAH  KEC. KOTA KUALASIMPANG', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('55', 'Rabat Beton', 'DSN. I DS. SRIWIJAYA KEC. KOTA KUALASIMPANG', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('56', 'Saluran Drainase', 'Dsn. Garuda Desa Landuh Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('57', 'Saluran Drainase', 'Gg. Nusantara Dsn. Al Ikhsan Desa Kota Lintang Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('58', 'Saluran Drainase', 'Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('59', 'Saluran Drainase', 'Dsn. Melur Desa Bukit Tempurung Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('60', 'Saluran Drainase', 'Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('61', 'Talud', 'PEMBANGUNAN TALUD KP.KOTA LINTANG BAWAH DSN.AL-IKHSAN Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('62', 'Sumur Dengan Pompa', 'Ds. Perdamaian Kec. Kota Kuala Simpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('63', 'Parit Beton', 'Parit Beton Dsn. Sadar Kp. Sriwijaya Kec. Kota Kualasimpang', 'Kota Kuala Simpang', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('64', 'Parit Beton', 'Rehab Parit Jalan Puskesmas Dusun Ar Rahman, Kec. Kota Kualasimpang,Kota Lintang ', 'Kota Kuala Simpang', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('65', 'Saluran Drainase', 'Lining Drainase Pajak Pagi Kecamatan Kota Kualasimpang', 'Kota Kuala Simpang', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('66', 'Saluran Drainage', 'Ds. Paya Ketenggar Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('67', 'Saluran Drainage', 'Bukit Panjang Ds. Matang Ara Jawa Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('68', 'Saluran Drainage', 'Ds. Paya Ketenggar Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('69', 'Saluran Drainage', 'Bukit Panjang Ds. Matang Ara Jawa Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('70', 'Saluran Drainage', 'Lueng Manyo Ds. Krueng Sikajang Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('71', 'Sumur Bor', 'Kp. Alue Sentang Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('72', 'Saluran Drainage', 'Kp. Sampaimah Kec. Manyak Payed', 'Manyak Payed', 'Baik', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('73', 'Box Culvert', 'Pembangunan Jaringan Irigasi dan Box Culvert Gp. Seunebok Punti Kec. Manyak Payed', 'Manyak Payed', 'Rusak Sedang', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('74', 'Jamban', 'Pembangunan Jaringan Irigasi Kp. Krueng Sikajang Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Berat');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('75', 'Jaringan Irigasi', 'Peningkatan Jaringan Irigasi D.I Bukit Panjang Kp. Matang Ara Jawa Kec. Manyak Payed (DAK) ', 'Manyak Payed', 'Rusak Sedang', 'Rusak Sedang');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('76', 'Box Culvert', 'Pembangunan Jaringan Irigasi dan Box Culvert Gp. Seunebok Punti Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('77', 'Jaringan Irigasi', 'Pembangunan Jaringan Irigasi Kp. Krueng Sikajang Kec. Manyak Payed', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('78', 'Jaringan Irigasi', 'KP. PAYA KETENGGAR KEC. MANYAK PAYED', 'Manyak Payed', 'Rusak Ringan', 'Rusak Ringan');
INSERT INTO `aset` (`no`, `nama_barang`, `lokasi`, `kecamatan`, `kondisi_sebelum_banjir`, `kondisi_setelah_banjir`) VALUES ('79', 'Parit beton', 'Pembangunan Parit Beton Kp. Pahlawan Kec. Manyak Payed', 'Manyak Payed', 'Baik', 'Rusak Ringan');

-- Foto kerusakan yang terekam di aset.ibd (No. 71)
UPDATE `aset` SET `foto_kerusakan`='uploads/kerusakan/0555f7fc213d905032eca7174bc77468.png' WHERE `no`=71;
