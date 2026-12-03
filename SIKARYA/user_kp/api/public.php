<?php
// ============================================================
// API PUBLIK — GET /api/public.php
// Mengambil seluruh data dari tabel `aset` (tanpa perlu login),
// dipakai oleh halaman publik (public-*.js).
//
// Kondisi yang ditampilkan ke publik = kondisi_setelah_banjir,
// karena itulah kondisi terkini infrastruktur pasca banjir.
// ============================================================

require "config.php";
require "helpers.php";
pastikanKolomProgres($conn);

$result = mysqli_query($conn, "SELECT id, no, nama_barang, lokasi, kecamatan,
    kondisi_sebelum_banjir, kondisi_setelah_banjir, foto_kerusakan, progres
    FROM aset ORDER BY CAST(no AS UNSIGNED) ASC");

if (!$result) {
    // Fallback untuk skema lama yang mungkin belum memiliki kolom id.
    $result = mysqli_query($conn, "SELECT * FROM aset ORDER BY CAST(no AS UNSIGNED) ASC");
}
if (!$result) {
    http_response_code(500);
    echo json_encode(["error" => "Gagal mengambil data aset: " . mysqli_error($conn)]);
    exit;
}

$data = [];
$rekapKondisi = [
    'ringan' => 0,
    'sedang' => 0,
    'berat'  => 0,
];

if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $rawSetelah = $row['kondisi_setelah_banjir'] ?? '';
        $labelSetelah = labelKondisi($rawSetelah);

        if ($labelSetelah === 'Rusak Ringan') {
            $rekapKondisi['ringan']++;
        } elseif ($labelSetelah === 'Rusak Sedang') {
            $rekapKondisi['sedang']++;
        } elseif ($labelSetelah === 'Rusak Berat') {
            $rekapKondisi['berat']++;
        }

        $data[] = [
            "id" => isset($row['id']) ? (int)$row['id'] : 0,
            "no" => (int)($row['no'] ?? 0),
            "nama" => namaBersih($row['nama_barang'] ?? ''),
            "lokasi" => $row['lokasi'] ?? '',
            "kecamatan" => $row['kecamatan'] ?? '',
            "kondisi" => $labelSetelah,
            "kondisiLabel" => $labelSetelah,
            "kondisiSebelum" => labelKondisi($row['kondisi_sebelum_banjir'] ?? ''),
            "foto_kerusakan" => $row['foto_kerusakan'] ?? null,
            "progres" => labelProgres($row['progres'] ?? ''),
        ];
    }
}

header('Content-Type: application/json; charset=utf-8');

echo json_encode([
    "total" => count($data),
    "rekapKondisi" => [
        "ringan" => $rekapKondisi['ringan'],
        "sedang" => $rekapKondisi['sedang'],
        "berat"  => $rekapKondisi['berat'],
    ],
    "data" => $data,
], JSON_UNESCAPED_UNICODE);
?>
