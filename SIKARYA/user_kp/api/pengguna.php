<?php
// ============ CRUD MANAJEMEN PENGGUNA (ADMIN) ============
// Tabel `user`: id, username, password, nama_lengkap
// GET    -> daftar semua pengguna
// POST   -> tambah pengguna baru
// PUT    -> update pengguna (butuh "id" di body; password opsional)
// DELETE -> hapus pengguna (?id=...)

require "config.php";
require "helpers.php";
requireLogin();

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $result = mysqli_query($conn, "SELECT id, nama_lengkap, username FROM user ORDER BY id ASC");
    if (!$result) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal mengambil data pengguna: " . mysqli_error($conn)]);
        exit;
    }
    $data = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = [
            "id" => (int) $row['id'],
            "nama" => $row['nama_lengkap'],
            "username" => $row['username'],
        ];
    }
    echo json_encode($data);
    exit;
}

if ($method === 'POST') {
    $input = getJsonInput();
    $nama = trim($input['nama'] ?? '');
    $username = trim($input['username'] ?? '');
    $password = $input['password'] ?? '';

    if (!$username || !$password) {
        http_response_code(400);
        echo json_encode(["error" => "Username dan password wajib diisi."]);
        exit;
    }
    if (strlen($password) < 6) {
        http_response_code(400);
        echo json_encode(["error" => "Password minimal 6 karakter."]);
        exit;
    }

    $cek = mysqli_prepare($conn, "SELECT id FROM user WHERE username = ?");
    mysqli_stmt_bind_param($cek, "s", $username);
    mysqli_stmt_execute($cek);
    if (mysqli_stmt_get_result($cek)->fetch_assoc()) {
        http_response_code(409);
        echo json_encode(["error" => "Username sudah dipakai."]);
        exit;
    }

    $hash = password_hash($password, PASSWORD_BCRYPT);
    $stmt = mysqli_prepare($conn, "INSERT INTO user (nama_lengkap, username, password) VALUES (?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "sss", $nama, $username, $hash);

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(["success" => true, "id" => mysqli_insert_id($conn)]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => mysqli_error($conn)]);
    }
    exit;
}

if ($method === 'PUT') {
    $input = getJsonInput();
    $id = (int) ($input['id'] ?? 0);
    $nama = trim($input['nama'] ?? '');
    $username = trim($input['username'] ?? '');
    $password = $input['password'] ?? '';

    if (!$id || !$username) {
        http_response_code(400);
        echo json_encode(["error" => "Data tidak lengkap."]);
        exit;
    }

    $cek = mysqli_prepare($conn, "SELECT id FROM user WHERE username = ? AND id != ?");
    mysqli_stmt_bind_param($cek, "si", $username, $id);
    mysqli_stmt_execute($cek);
    if (mysqli_stmt_get_result($cek)->fetch_assoc()) {
        http_response_code(409);
        echo json_encode(["error" => "Username sudah dipakai akun lain."]);
        exit;
    }

    if ($password) {
        if (strlen($password) < 6) {
            http_response_code(400);
            echo json_encode(["error" => "Password baru minimal 6 karakter."]);
            exit;
        }
        $hash = password_hash($password, PASSWORD_BCRYPT);
        $stmt = mysqli_prepare($conn, "UPDATE user SET nama_lengkap=?, username=?, password=? WHERE id=?");
        mysqli_stmt_bind_param($stmt, "sssi", $nama, $username, $hash, $id);
    } else {
        $stmt = mysqli_prepare($conn, "UPDATE user SET nama_lengkap=?, username=? WHERE id=?");
        mysqli_stmt_bind_param($stmt, "ssi", $nama, $username, $id);
    }

    if (mysqli_stmt_execute($stmt)) {
        if ($id === (int) ($_SESSION['admin_id'] ?? 0)) {
            $_SESSION['admin_username'] = $username;
            $_SESSION['admin_nama'] = $nama;
        }
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => mysqli_error($conn)]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = (int) ($_GET['id'] ?? 0);
    if (!$id) {
        http_response_code(400);
        echo json_encode(["error" => "ID tidak valid."]);
        exit;
    }
    if ($id === (int) ($_SESSION['admin_id'] ?? 0)) {
        http_response_code(400);
        echo json_encode(["error" => "Tidak bisa menghapus akun yang sedang login."]);
        exit;
    }
    $stmt = mysqli_prepare($conn, "DELETE FROM user WHERE id=?");
    mysqli_stmt_bind_param($stmt, "i", $id);
    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => mysqli_error($conn)]);
    }
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method tidak didukung."]);
