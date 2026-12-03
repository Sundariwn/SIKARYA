<?php
// ============ HELPER BERSAMA ============
// Dipakai di semua file api/*.php — jangan dihapus.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Panggil ini di endpoint yang WAJIB login (semua endpoint admin).
function requireLogin() {
    if (!isset($_SESSION['admin_id'])) {
        http_response_code(401);
        echo json_encode(["error" => "Belum login atau sesi habis. Silakan login ulang."]);
        exit;
    }
}

// Ambil body JSON dari fetch(..., { body: JSON.stringify(...) })
function getJsonInput() {
    $data = json_decode(file_get_contents("php://input"), true);
    return $data ?? [];
}

// Normalisasi kondisi agar mendukung kode singkatan (B, RR, RS, RB) maupun teks lengkap
function normalisasiKondisi(?string $kode): string {
    if ($kode === null) return '';
    $k = trim($kode);
    $upper = strtoupper($k);
    if ($upper === 'B' || strcasecmp($k, 'Baik') === 0) return 'Baik';
    if ($upper === 'RR' || strcasecmp($k, 'Rusak Ringan') === 0) return 'Rusak Ringan';
    if ($upper === 'RS' || strcasecmp($k, 'Rusak Sedang') === 0) return 'Rusak Sedang';
    if ($upper === 'RB' || strcasecmp($k, 'Rusak Berat') === 0) return 'Rusak Berat';
    return $k;
}

// Ubah kode/teks kondisi jadi label resmi yang rapi
function labelKondisi(?string $kode): string {
    $norm = normalisasiKondisi($kode);
    return $norm !== '' ? $norm : 'Tidak Tercatat';
}
// ============ PROGRES PENANGANAN ============
const PROGRES_DEFAULT = 'Belum Ditangani';

// Hanya tiga nilai yang diizinkan; selain itu dianggap "Belum Ditangani".
function labelProgres(?string $nilai): string {
    $n = strtolower(trim((string) $nilai));
    if ($n === 'sedang ditangani' || $n === 'sedang') return 'Sedang Ditangani';
    if ($n === 'selesai ditangani' || $n === 'selesai') return 'Selesai Ditangani';
    return PROGRES_DEFAULT;
}

// Menambahkan kolom `progres` otomatis jika belum ada (aman dipanggil berulang).
function pastikanKolomProgres($conn) {
    try {
        $cek = mysqli_query($conn, "SHOW COLUMNS FROM aset LIKE 'progres'");
        if ($cek && mysqli_num_rows($cek) === 0) {
            mysqli_query($conn, "ALTER TABLE aset ADD COLUMN progres VARCHAR(30) NOT NULL DEFAULT '" . PROGRES_DEFAULT . "'");
        }
    } catch (Throwable $e) {
        // Abaikan; error sebenarnya akan dilaporkan oleh query utama endpoint.
    }
}

// ============ NAMA JENIS INFRASTRUKTUR ============
// Merapikan nama: spasi ganda/spasi tepi dibuang dan setiap kata diawali huruf besar,
// sehingga "Parit  Beton", "Parit beton", dan "Parit Beton" dianggap satu jenis.
function namaBersih($nama): string {
    $n = preg_replace('/\s+/u', ' ', trim((string) $nama));
    return ucwords(mb_strtolower($n, 'UTF-8'));
}
?>
