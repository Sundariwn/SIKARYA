<?php
// ============ LOGIN ============
// Menerima POST JSON: { "username": "...", "password": "..." }
// Kolom tabel `user`: id, username, password, nama_lengkap

require "config.php";
require "helpers.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method tidak didukung."]);
    exit;
}

$input = getJsonInput();
$username = trim($input['username'] ?? '');
$password = $input['password'] ?? '';

if (!$username || !$password) {
    echo json_encode(["success" => false, "message" => "Username dan password wajib diisi."]);
    exit;
}

$stmt = mysqli_prepare($conn, "SELECT id, nama_lengkap, username, password FROM user WHERE username = ?");
mysqli_stmt_bind_param($stmt, "s", $username);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
$user = mysqli_fetch_assoc($result);

if (!$user || !password_verify($password, $user['password'])) {
    echo json_encode(["success" => false, "message" => "Username atau password salah."]);
    exit;
}

// Login berhasil -> simpan sesi
$_SESSION['admin_id']       = $user['id'];
$_SESSION['admin_username'] = $user['username'];
$_SESSION['admin_nama']     = $user['nama_lengkap'];

echo json_encode([
    "success" => true,
    "user" => [
        "id" => $user['id'],
        "nama" => $user['nama_lengkap'],
        "username" => $user['username']
    ]
]);
?>
