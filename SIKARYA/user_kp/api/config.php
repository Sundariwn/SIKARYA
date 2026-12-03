<?php
// ============ KONFIGURASI DATABASE ============
// Sesuaikan dengan kredensial MySQL di komputer/server Anda.

$DB_HOST = '127.0.0.1';
$DB_NAME = 'db_kp';
$DB_USER = 'root';
$DB_PASS = '';

// MySQLi
$conn = mysqli_connect($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);

if (!$conn) {
    header('Content-Type: application/json');
    http_response_code(500);
    die(json_encode(["error" => "Koneksi database gagal: " . mysqli_connect_error()]));
}

mysqli_set_charset($conn, "utf8mb4");

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
