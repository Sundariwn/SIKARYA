<?php
// Dipanggil dari assets/js/auth-guard.js di setiap halaman admin,
// untuk mastiin yang buka halaman itu memang udah login.
require "config.php";
require "helpers.php";

if (isset($_SESSION['admin_id'])) {
    echo json_encode([
        "loggedIn" => true,
        "nama" => $_SESSION['admin_nama'] ?: $_SESSION['admin_username'],
        "username" => $_SESSION['admin_username']
    ]);
} else {
    echo json_encode(["loggedIn" => false]);
}
?>
