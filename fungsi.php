<?php
const NAMA_APLIKASI = "Perpus Mini";

function labelStok(int $stok): string
{
    if ($stok === 0) {
        return "Habis";
    }

    if ($stok <= 2) {
        return "Menipis";
    }

    return "Tersedia";
}

// Tugas 1: 1980-1989 menjadi "1980-an"
function labelTahun(int $tahun): string
{
    return (intdiv($tahun, 10) * 10) . "-an";
}

// Tugas 2: cari pada judul dan penulis
function cariBuku(array $daftar, string $kata): array
{
    $kata = trim($kata);

    if ($kata === "") {
        return $daftar;
    }

    return array_filter($daftar, function (array $b) use ($kata): bool {
        $judul = strtolower($b["judul"]);
        $penulis = strtolower($b["penulis"]);
        $kunci = strtolower($kata);

        return str_contains($judul, $kunci) || str_contains($penulis, $kunci);
    });
}

function tanggalServer(): string
{
    date_default_timezone_set("Asia/Makassar");

    return date("d-m-Y");
}
?>
