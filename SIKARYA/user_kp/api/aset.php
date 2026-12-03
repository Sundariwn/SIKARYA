
<?php
require "config.php";
require "helpers.php";
requireLogin();
pastikanKolomProgres($conn);

$method = $_SERVER['REQUEST_METHOD'];

// Lokasi folder penyimpanan foto
$folderFoto = dirname(__DIR__) . '/uploads/kerusakan/';

// Fungsi untuk mengunggah foto kerusakan
function uploadFotoKerusakan($folderFoto) {
    if (!isset($_FILES['foto_kerusakan']) ||
        $_FILES['foto_kerusakan']['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }

    $file = $_FILES['foto_kerusakan'];

    if ($file['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(["error" => "Gagal mengunggah foto."]);
        exit;
    }

    // Maksimal ukuran foto 5 MB
    if ($file['size'] > 5 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(["error" => "Ukuran foto maksimal 5 MB."]);
        exit;
    }

    // Periksa tipe file sebenarnya
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = finfo_file($finfo, $file['tmp_name']);
    finfo_close($finfo);

    $jenisFile = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp'
    ];

    if (!isset($jenisFile[$mime])) {
        http_response_code(400);
        echo json_encode(["error" => "Format foto harus JPG, PNG, atau WEBP."]);
        exit;
    }

    if (!is_dir($folderFoto)) {
        mkdir($folderFoto, 0755, true);
    }

    if (!is_writable($folderFoto)) {
        http_response_code(500);
        echo json_encode(["error" => "Folder foto tidak dapat ditulisi."]);
        exit;
    }

    $namaFile = bin2hex(random_bytes(16)) . '.' . $jenisFile[$mime];
    $tujuan = $folderFoto . $namaFile;

    if (!move_uploaded_file($file['tmp_name'], $tujuan)) {
        http_response_code(500);
        echo json_encode(["error" => "Foto gagal disimpan ke folder."]);
        exit;
    }

    return 'uploads/kerusakan/' . $namaFile;
}

// GET: Mengambil daftar aset
if ($method === 'GET') {
    $q = trim($_GET['q'] ?? '');

    $sql = "SELECT id, no, nama_barang, lokasi, kecamatan,
            kondisi_sebelum_banjir, kondisi_setelah_banjir,
            foto_kerusakan, progres FROM aset";

    if ($q !== '') {
        $like = '%' . $q . '%';
        $stmt = mysqli_prepare($conn, $sql . "
            WHERE nama_barang LIKE ? OR lokasi LIKE ? OR kecamatan LIKE ?
            ORDER BY CAST(no AS UNSIGNED) ASC");
        mysqli_stmt_bind_param($stmt, "sss", $like, $like, $like);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
    } else {
        $result = mysqli_query($conn, $sql . " ORDER BY CAST(no AS UNSIGNED) ASC");
    }

    if (!$result) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal mengambil data aset."]);
        exit;
    }

    $data = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = [
            "id" => (int) $row['id'],
            "no" => (int) $row['no'],
            "nama" => namaBersih($row['nama_barang'] ?? ''),
            "lokasi" => $row['lokasi'] ?? '',
            "kecamatan" => $row['kecamatan'] ?? '',
            "kondisiSebelum" => labelKondisi($row['kondisi_sebelum_banjir']),
            "kondisiSetelah" => labelKondisi($row['kondisi_setelah_banjir']),
            "foto_kerusakan" => $row['foto_kerusakan'] ?? null,
            "progres" => labelProgres($row['progres'] ?? '')
        ];
    }

    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// POST: Tambah atau edit data aset
if ($method === 'POST') {
    $input = !empty($_POST) ? $_POST : getJsonInput();

    $id = (int) ($input['id'] ?? 0);
    $no = (int) ($input['no'] ?? 0);
    $nama = namaBersih($input['nama'] ?? '');
    $lokasi = trim($input['lokasi'] ?? '');
    $kecamatan = trim($input['kecamatan'] ?? '');

    $kSebelum = !empty($input['kondisiSebelum'])
        ? labelKondisi($input['kondisiSebelum']) : null;

    $kSetelah = !empty($input['kondisiSetelah'])
        ? labelKondisi($input['kondisiSetelah']) : null;

    $progres = labelProgres($input['progres'] ?? '');

    if (!$no || !$nama) {
        http_response_code(400);
        echo json_encode(["error" => "Nomor urut dan nama barang wajib diisi."]);
        exit;
    }

    // Jika ada foto baru, simpan terlebih dahulu
    $fotoBaru = uploadFotoKerusakan($folderFoto);

    if ($id > 0) {
        // Ambil foto lama agar bisa dipertahankan jika tidak ada foto baru
        $cek = mysqli_prepare($conn, "SELECT foto_kerusakan FROM aset WHERE id=?");
        mysqli_stmt_bind_param($cek, "i", $id);
        mysqli_stmt_execute($cek);
        $hasilCek = mysqli_stmt_get_result($cek);
        $dataLama = mysqli_fetch_assoc($hasilCek);

        if (!$dataLama) {
            if ($fotoBaru) {
                @unlink(dirname(__DIR__) . '/' . $fotoBaru);
            }
            http_response_code(404);
            echo json_encode(["error" => "Data aset tidak ditemukan."]);
            exit;
        }

        $fotoLama = $dataLama['foto_kerusakan'];

        if ($fotoBaru !== null) {
            $stmt = mysqli_prepare($conn, "UPDATE aset SET
                no=?, nama_barang=?, lokasi=?, kecamatan=?,
                kondisi_sebelum_banjir=?, kondisi_setelah_banjir=?,
                foto_kerusakan=?, progres=? WHERE id=?");

            mysqli_stmt_bind_param(
                $stmt, "isssssssi",
                $no, $nama, $lokasi, $kecamatan,
                $kSebelum, $kSetelah, $fotoBaru, $progres, $id
            );
        } else {
            $stmt = mysqli_prepare($conn, "UPDATE aset SET
                no=?, nama_barang=?, lokasi=?, kecamatan=?,
                kondisi_sebelum_banjir=?, kondisi_setelah_banjir=?,
                progres=?
                WHERE id=?");

            mysqli_stmt_bind_param(
                $stmt, "issssssi",
                $no, $nama, $lokasi, $kecamatan,
                $kSebelum, $kSetelah, $progres, $id
            );
        }

        if (mysqli_stmt_execute($stmt)) {
            // Hapus foto lama hanya setelah foto baru berhasil disimpan ke database
            if ($fotoBaru !== null && !empty($fotoLama)) {
                $pathLama = dirname(__DIR__) . '/' . $fotoLama;
                if (is_file($pathLama)) {
                    @unlink($pathLama);
                }
            }

            echo json_encode(["success" => true]);
        } else {
            if ($fotoBaru) {
                @unlink(dirname(__DIR__) . '/' . $fotoBaru);
            }
            http_response_code(500);
            echo json_encode(["error" => "Gagal memperbarui data aset."]);
        }
    } else {
        $stmt = mysqli_prepare($conn, "INSERT INTO aset
            (no, nama_barang, lokasi, kecamatan,
             kondisi_sebelum_banjir, kondisi_setelah_banjir, foto_kerusakan, progres)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

        mysqli_stmt_bind_param(
            $stmt, "isssssss",
            $no, $nama, $lokasi, $kecamatan,
            $kSebelum, $kSetelah, $fotoBaru, $progres
        );

        if (mysqli_stmt_execute($stmt)) {
            echo json_encode([
                "success" => true,
                "id" => mysqli_insert_id($conn)
            ]);
        } else {
            if ($fotoBaru) {
                @unlink(dirname(__DIR__) . '/' . $fotoBaru);
            }
            http_response_code(500);
            echo json_encode(["error" => "Gagal menambahkan data aset."]);
        }
    }

    exit;
}

// PUT: Mendukung update JSON lama tanpa unggah foto
if ($method === 'PUT') {
    $input = getJsonInput();

    $id = (int) ($input['id'] ?? 0);
    $no = (int) ($input['no'] ?? 0);
    $nama = namaBersih($input['nama'] ?? '');
    $lokasi = trim($input['lokasi'] ?? '');
    $kecamatan = trim($input['kecamatan'] ?? '');

    $kSebelum = !empty($input['kondisiSebelum'])
        ? labelKondisi($input['kondisiSebelum']) : null;

    $kSetelah = !empty($input['kondisiSetelah'])
        ? labelKondisi($input['kondisiSetelah']) : null;

    $progres = labelProgres($input['progres'] ?? '');

    if (!$id || !$no || !$nama) {
        http_response_code(400);
        echo json_encode(["error" => "ID, nomor urut, dan nama barang wajib diisi."]);
        exit;
    }

    $stmt = mysqli_prepare($conn, "UPDATE aset SET
        no=?, nama_barang=?, lokasi=?, kecamatan=?,
        kondisi_sebelum_banjir=?, kondisi_setelah_banjir=?,
        progres=?
        WHERE id=?");

    mysqli_stmt_bind_param(
        $stmt, "issssssi",
        $no, $nama, $lokasi, $kecamatan,
        $kSebelum, $kSetelah, $progres, $id
    );

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Gagal memperbarui data aset."]);
    }

    exit;
}

// DELETE: Menghapus data aset
if ($method === 'DELETE') {
    $id = (int) ($_GET['id'] ?? 0);

    if (!$id) {
        http_response_code(400);
        echo json_encode(["error" => "ID tidak valid."]);
        exit;
    }

    $stmt = mysqli_prepare($conn, "DELETE FROM aset WHERE id=?");
    mysqli_stmt_bind_param($stmt, "i", $id);

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Gagal menghapus data aset."]);
    }

    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method tidak didukung."]);
?>
