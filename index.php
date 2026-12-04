<?php
    require __DIR__ . "/fungsi.php";

    $judulHalaman = "Katalog Buku";
    $pesan = "";
    $kelasPesan = "pesan-sukses";

    require __DIR__ . "/koneksi.php";

    $kategori = [];
    foreach (mysqli_query($conn, "SELECT id, nama FROM kategori ORDER BY id") as $k) {
        $kategori[$k["id"]] = $k["nama"];
    }

    if (isset($_POST["simpan"])) {
        $judulBaru = trim($_POST["judul"] ?? "");
        $penulisBaru = trim($_POST["penulis"] ?? "");

        if ($judulBaru === "" || $penulisBaru === "") {
            $pesan = "Judul dan penulis wajib diisi.";
            $kelasPesan = "pesan-error";
        } else {
            $idKategori = (int) ($_POST["kategori"] ?? 1);
            $tahun = (int) ($_POST["tahun"] ?? 0);
            $stok = (int) ($_POST["stok"] ?? 0);

            $stmt = mysqli_prepare($conn,
                "INSERT INTO buku (judul, penulis, kategori, tahun, stok)
                VALUES (?, ?, ?, ?, ?)"
            );
            mysqli_stmt_bind_param($stmt, "ssiii", $judulBaru, $penulisBaru, $idKategori, $tahun, $stok);
            mysqli_stmt_execute($stmt);
            $pesan = "Buku ditambahkan: " . htmlspecialchars($judulBaru) . ".";
        }
    }

    $buku = mysqli_fetch_all(mysqli_query($conn, "SELECT * FROM buku1 ORDER BY id"), MYSQLI_ASSOC);

    $kataCari = $_GET["cari"] ?? "";
    $hasil = cariBuku($buku, $kataCari);

    require __DIR__ . "/partials/header.php";
?>
        <main class="konten">
            <h1><?= $judulHalaman ?></h1>

            <?php if ($pesan !== ""): ?>
                <p class="<?= $kelasPesan ?>"><?= $pesan ?></p>
            <?php endif; ?>

            <?php if (count($hasil) === 0): ?>
                <p class="ringkas">
                    Tidak ada buku yang cocok dengan kata kunci
                    "<?= htmlspecialchars($kataCari) ?>".
                </p>
            <?php else: ?>
                <table class="tabel-data">
                    <caption>Koleksi <?= NAMA_APLIKASI ?></caption>
                    <thead>
                        <tr>
                            <th scope="col">Judul</th>
                            <th scope="col">Penulis</th>
                            <th scope="col">Kategori</th>
                            <th scope="col">Tahun</th>
                            <th scope="col">Stok</th>
                        </tr>
                    </thead>
                    <tbody>
                    <?php foreach ($hasil as $b): ?>
                        <tr>
                            <td><?= htmlspecialchars($b["judul"]) ?></td>
                            <td><?= htmlspecialchars($b["penulis"]) ?></td>
                            <td><?= $kategori[$b["kategori"]] ?? "-" ?></td>
                            <td><?= labelTahun((int) $b["tahun"]) ?></td>
                            <td><?= $b["stok"] ?> &middot; <?= labelStok((int) $b["stok"]) ?></td>
                        </tr>
                    <?php endforeach; ?>
                    </tbody>
                </table>
            <?php endif; ?>
        </main>

<?php require __DIR__ . "/partials/sidebar.php"; ?>
<?php require __DIR__ . "/partials/footer.php"; ?>