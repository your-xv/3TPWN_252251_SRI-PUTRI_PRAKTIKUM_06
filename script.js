// 1. Ambil elemen yang dibutuhkan
const isiTabel = document.getElementById("isiTabel");
const inputCari = document.getElementById("cari");
const totalBuku = document.getElementById("totalBuku");
const terpilih = document.getElementById("terpilih");

// 2. Hitung jumlah baris yang sedang tampil
function perbaruiTotal() {
    const baris = isiTabel.querySelectorAll("tr:not([hidden])");
    totalBuku.textContent = "Total judul: " + baris.length;
}

perbaruiTotal();

// 3. Cari judul atau penulis ketika pengguna mengetik
inputCari.addEventListener("input", function () {
    const kata = inputCari.value.trim().toLowerCase();
    const semuaBaris = isiTabel.querySelectorAll("tr");

    for (let i = 0; i < semuaBaris.length; i++) {
        const judul = semuaBaris[i].cells[0].textContent.toLowerCase();
        const penulis = semuaBaris[i].cells[1].textContent.toLowerCase();
        semuaBaris[i].hidden = !judul.includes(kata) && !penulis.includes(kata);
    }

    perbaruiTotal();
});

// 4. Sorot baris, tandai stok menipis, dan hapus baris terpilih
isiTabel.addEventListener("click", function (event) {
    const baris = event.target.closest("tr");

    if (baris === null) {
        return;
    }

    const aktif = baris.classList.toggle("dipilih");
    terpilih.textContent = aktif
        ? "Dipilih: " + baris.cells[0].textContent
        : "Dipilih: -";

    // Hanya satu baris yang dipilih pada satu waktu
    const semuaBaris = isiTabel.querySelectorAll("tr");
    for (let i = 0; i < semuaBaris.length; i++) {
        if (semuaBaris[i] !== baris) {
            semuaBaris[i].classList.remove("dipilih");
        }
    }
});

const tombolMenipis = document.getElementById("tombolMenipis");
tombolMenipis.addEventListener("click", function () {
    const semuaBaris = isiTabel.querySelectorAll("tr");

    for (let i = 0; i < semuaBaris.length; i++) {
        const stok = Number(semuaBaris[i].cells[4].textContent);
        semuaBaris[i].classList.toggle("menipis", stok <= 3);
    }
});

document.getElementById("tombolHapus").addEventListener("click", function () {
    const barisDipilih = isiTabel.querySelector("tr.dipilih");

    if (barisDipilih === null) {
        terpilih.textContent = "Pilih satu baris terlebih dahulu.";
        return;
    }

    barisDipilih.remove();
    terpilih.textContent = "Dipilih: -";
    perbaruiTotal();
});

// 5. Buat baris tabel dari sebuah array
const formBuku = document.getElementById("formBuku");

function buatBaris(data) {
    const baris = document.createElement("tr");

    for (let i = 0; i < data.length; i++) {
        const sel = document.createElement("td");
        sel.textContent = data[i];
        baris.appendChild(sel);
    }

    return baris;
}

// 6. Ambil kolom isian dan kotak pesan
const inputJudul = document.getElementById("judul");
const inputPenulis = document.getElementById("penulis");
const inputTahun = document.getElementById("tahun");
const inputStok = document.getElementById("stok");
const kotakError = document.getElementById("pesanError");
const pesanSukses = document.getElementById("pesanSukses");
const tombolTambah = document.getElementById("tombolTambah");

// 7. Periksa judul: kosong, panjang minimal, dan duplikat
function judulSudahAda(nilai) {
    const semuaBaris = isiTabel.querySelectorAll("tr");

    for (let i = 0; i < semuaBaris.length; i++) {
        const judul = semuaBaris[i].cells[0].textContent;

        if (judul.toLowerCase() === nilai.toLowerCase()) {
            return true;
        }
    }

    return false;
}

function cekJudul(nilai) {
    if (nilai === "") {
        return "Judul wajib diisi.";
    }

    if (nilai.length < 3) {
        return "Judul minimal 3 karakter.";
    }

    if (judulSudahAda(nilai)) {
        return "Judul sudah ada di katalog.";
    }

    return "";
}

function cekPenulis(nilai) {
    if (nilai === "") {
        return "Penulis wajib diisi.";
    }

    if (nilai.length < 3) {
        return "Penulis minimal 3 karakter.";
    }

    // Nama penulis tidak boleh mengandung angka
    for (let i = 0; i < nilai.length; i++) {
        if (nilai[i] !== " " && !isNaN(nilai[i])) {
            return "Nama penulis tidak boleh berisi angka.";
        }
    }

    return "";
}

// 8. Periksa angka: tahun dan stok
function cekTahun(nilai) {
    const angka = Number(nilai);
    const tahunIni = new Date().getFullYear();

    if (nilai === "") {
        return "Tahun wajib diisi.";
    }

    if (!Number.isInteger(angka)) {
        return "Tahun harus berupa angka bulat.";
    }

    if (angka < 1900 || angka > tahunIni) {
        return "Tahun harus antara 1900 dan " + tahunIni + ".";
    }

    return "";
}

function cekStok(nilai) {
    const angka = Number(nilai);

    if (nilai === "") {
        return "Stok wajib diisi.";
    }

    if (!Number.isInteger(angka)) {
        return "Stok harus berupa angka bulat.";
    }

    if (angka < 0) {
        return "Stok tidak boleh negatif.";
    }

    return "";
}

// 9. Periksa semua kolom dengan satu loop
function validasiForm() {
    const kolom = [
        { input: inputJudul, cek: cekJudul },
        { input: inputPenulis, cek: cekPenulis },
        { input: inputTahun, cek: cekTahun },
        { input: inputStok, cek: cekStok }
    ];

    const daftarError = [];

    for (let i = 0; i < kolom.length; i++) {
        const pesan = kolom[i].cek(kolom[i].input.value.trim());
        kolom[i].input.classList.toggle("salah", pesan !== "");

        if (pesan !== "") {
            daftarError.push(pesan);
        }
    }

    return daftarError;
}

// 10. Tampilkan pesan dan tahan submit jika ada kesalahan
function tampilkanError(daftarError) {
    kotakError.innerHTML = "";

    daftarError.forEach(function (pesan) {
        const item = document.createElement("li");
        item.textContent = pesan;
        kotakError.appendChild(item);
    });
}

let jumlahGagal = 0;

formBuku.addEventListener("submit", function (event) {
    event.preventDefault();

    pesanSukses.textContent = "";
    const daftarError = validasiForm();
    tampilkanError(daftarError);

    if (daftarError.length > 0) {
        jumlahGagal++;

        if (jumlahGagal >= 3) {
            tombolTambah.disabled = true;
            tombolTambah.textContent = "Terkunci - refresh halaman";
            pesanSukses.textContent =
                "Tiga kali percobaan gagal. Refresh halaman untuk mencoba lagi.";
        }
        return;
    }

    const data = [
        inputJudul.value.trim(),
        inputPenulis.value.trim(),
        document.getElementById("kategori").value,
        inputTahun.value.trim(),
        inputStok.value.trim()
    ];

    isiTabel.appendChild(buatBaris(data));
    pesanSukses.textContent = "Buku ditambahkan: " + data[0];
    kotakError.innerHTML = "";
    formBuku.reset();

    const semuaInput = [inputJudul, inputPenulis, inputTahun, inputStok];
    semuaInput.forEach(function (input) {
        input.classList.remove("salah");
    });

    jumlahGagal = 0;
    perbaruiTotal();
});
