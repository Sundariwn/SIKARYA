<?php
// ============ RINGKASAN DASHBOARD ADMIN ============
require "config.php";
require "helpers.php";
requireLogin();

function ambilJumlah($conn, $sql) {
    $result = mysqli_query($conn, $sql);
    if (!$result) {
        return 0;
    }
    $row = mysqli_fetch_assoc($result);
    return (int)($row['c'] ?? 0);
}

// Total aset & user
$total     = ambilJumlah($conn, "SELECT COUNT(*) c FROM aset");
$totalUser = ambilJumlah($conn, "SELECT COUNT(*) c FROM user");

// Kondisi setelah banjir (mendukung teks lengkap dari dataset maupun kode singkatan)
$ringan = ambilJumlah($conn, "SELECT COUNT(*) c FROM aset WHERE LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak ringan', 'rr')");
$sedang = ambilJumlah($conn, "SELECT COUNT(*) c FROM aset WHERE LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak sedang', 'rs')");
$berat  = ambilJumlah($conn, "SELECT COUNT(*) c FROM aset WHERE LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak berat', 'rb')");

// 8 jenis infrastruktur dengan jumlah kerusakan (Ringan + Sedang + Berat) terbanyak
$sqlJenis = "SELECT nama_barang,
    SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak ringan', 'rr') THEN 1 ELSE 0 END) AS ringan,
    SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak sedang', 'rs') THEN 1 ELSE 0 END) AS sedang,
    SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak berat', 'rb') THEN 1 ELSE 0 END) AS berat,
    SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak ringan', 'rr', 'rusak sedang', 'rs', 'rusak berat', 'rb') THEN 1 ELSE 0 END) AS total_rusak
    FROM aset
    WHERE nama_barang IS NOT NULL AND TRIM(nama_barang) <> ''
    GROUP BY nama_barang
    HAVING total_rusak > 0
    ORDER BY total_rusak DESC
    LIMIT 8";

$resultJenis = mysqli_query($conn, $sqlJenis);
$jenisTerbanyak = [];
if ($resultJenis) {
    while ($row = mysqli_fetch_assoc($resultJenis)) {
        $jenisTerbanyak[] = [
            "nama" => namaBersih($row['nama_barang']),
            "ringan" => (int)$row['ringan'],
            "sedang" => (int)$row['sedang'],
            "berat" => (int)$row['berat'],
            "total" => (int)$row['total_rusak'],
        ];
    }
}

// Rekap kerusakan berdasarkan kecamatan setelah banjir (Rusak Ringan, Sedang, Berat)
$sqlKecamatan = "SELECT 
        kecamatan,
        SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak ringan', 'rr') THEN 1 ELSE 0 END) AS ringan,
        SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak sedang', 'rs') THEN 1 ELSE 0 END) AS sedang,
        SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak berat', 'rb') THEN 1 ELSE 0 END) AS berat,
        SUM(CASE WHEN LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak ringan', 'rr', 'rusak sedang', 'rs', 'rusak berat', 'rb') THEN 1 ELSE 0 END) AS total_rusak
    FROM aset
    WHERE kecamatan IS NOT NULL
      AND TRIM(kecamatan) <> ''
      AND LOWER(TRIM(kondisi_setelah_banjir)) IN ('rusak ringan', 'rr', 'rusak sedang', 'rs', 'rusak berat', 'rb')
    GROUP BY kecamatan
    ORDER BY total_rusak DESC";

$resultKecamatan = mysqli_query($conn, $sqlKecamatan);
$kerusakanKecamatan = [];
if ($resultKecamatan) {
    while ($row = mysqli_fetch_assoc($resultKecamatan)) {
        $kerusakanKecamatan[] = [
            "kecamatan" => trim($row['kecamatan']),
            "ringan" => (int)$row['ringan'],
            "sedang" => (int)$row['sedang'],
            "berat" => (int)$row['berat'],
            "total" => (int)$row['total_rusak'],
        ];
    }
}

// Data terbaru (10 baris terakhir)
$resultTerbaru = mysqli_query($conn, "SELECT id, no, nama_barang, lokasi, kecamatan,
    kondisi_sebelum_banjir, kondisi_setelah_banjir
    FROM aset
    ORDER BY id DESC
    LIMIT 10");

// Fallback jika id tidak ditemukan
if (!$resultTerbaru) {
    $resultTerbaru = mysqli_query($conn, "SELECT no, nama_barang, lokasi, kecamatan,
        kondisi_sebelum_banjir, kondisi_setelah_banjir
        FROM aset
        ORDER BY CAST(no AS UNSIGNED) DESC
        LIMIT 10");
}

$terbaru = [];
if ($resultTerbaru) {
    while ($row = mysqli_fetch_assoc($resultTerbaru)) {
        $terbaru[] = [
            "id" => isset($row['id']) ? (int)$row['id'] : 0,
            "no" => (int)$row['no'],
            "nama" => namaBersih($row['nama_barang']),
            "lokasi" => $row['lokasi'],
            "kecamatan" => $row['kecamatan'] ?? '',
            "kondisiSebelum" => labelKondisi($row['kondisi_sebelum_banjir']),
            "kondisiSetelah" => labelKondisi($row['kondisi_setelah_banjir']),
            "kondisiSetelahKode" => $row['kondisi_setelah_banjir'],
        ];
    }
}

header('Content-Type: application/json; charset=utf-8');

echo json_encode([
    "totalAset" => $total,
    "totalUser" => $totalUser,
    "ringan" => $ringan,
    "sedang" => $sedang,
    "berat" => $berat,
    "jenisTerbanyak" => $jenisTerbanyak,
    "kerusakanKecamatan" => $kerusakanKecamatan,
    "terbaru" => $terbaru,
], JSON_UNESCAPED_UNICODE);
?>
