import * as readline from "readline-sync";

// ==========================================
// TIPE DATA DAN PENYIMPANAN
// ==========================================
interface Kendaraan {
    id: string;
    plat: string;
    jamMasuk: string;
    jenisKendaraan: string;
    status: "Terparkir" | "Keluar";
}

const namaPetugas: string = "Kasir Pos 01";
const dataKendaraan: Kendaraan[] = [];
let nomorUrut: number = 1;
// ==========================================
// FUNGSI BANTUAN
// ==========================================

// Cek array: apakah plat ada dan statusnya masih terparkir
function masihTerparkir(plat: string): boolean {
    for (const kendaraan of dataKendaraan) {
        if (kendaraan.plat === plat && kendaraan.status === "Terparkir") {
            return true;
        }
    }

    return false;
}

// Format HH:MM dengan HH 00-23 dan MM 00-59
function jamValid(jam: string): boolean {
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(jam);
}

// ==========================================
// FITUR CREATE: KENDARAAN MASUK
// ==========================================
function kendaraanMasuk(): void {
    console.log("\n=== MENU KENDARAAN MASUK ===");

    // Input dan validasi plat nomor
    const plat: string = readline.question("Masukkan plat nomor: ").trim().toUpperCase();

    if (plat === "") {
        console.log("Pesan : plat nomor wajib diisi");
        return;
    }

    if (masihTerparkir(plat)) {
        console.log("Pesan : kendaraan masih terparkir");
        return;
    }

    // Input dan validasi jam masuk
    const jamMasuk: string = readline.question("Masukkan jam masuk (HH:MM): ").trim();

    if (!jamValid(jamMasuk)) {
        console.log("Pesan : format jam tidak valid");
        return;
    }

    // Tampilkan dan validasi pilihan jenis kendaraan
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis: string = readline.question("Pilih jenis kendaraan (1-3): ").trim();

    // Tentukan jenis kendaraan sesuai pilihan
    let jenisKendaraan: string;

    switch (pilihanJenis) {
        case "1":
            jenisKendaraan = "Motor";
            break;
        case "2":
            jenisKendaraan = "Mobil";
            break;
        case "3":
            jenisKendaraan = "Truk/Bus";
            break;
        default:
            console.log("Pesan : pilihan jenis kendaraan tidak valid");
            return;
    }

    // Buat ID karcis otomatis
    const id: string = "KRC" + String(nomorUrut).padStart(3, "0");

    // Bentuk objek kendaraan
    const kendaraanBaru: Kendaraan = {
        id: id,
        plat: plat,
        jamMasuk: jamMasuk,
        jenisKendaraan: jenisKendaraan,
        status: "Terparkir"
    };

    // Simpan objek ke array
    dataKendaraan.push(kendaraanBaru);
    nomorUrut++;

    // Cetak struk masuk
    console.log("\n========== STRUK MASUK ==========");
    console.log(`Petugas         : ${namaPetugas}`);
    console.log(`ID Karcis       : ${kendaraanBaru.id}`);
    console.log(`Plat Nomor      : ${kendaraanBaru.plat}`);
    console.log(`Jam Masuk       : ${kendaraanBaru.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraanBaru.jenisKendaraan}`);
    console.log("=================================");
}
    
// ==========================================
// FITUR CREATE: KENDARAAN KELUAR
// ==========================================

function kendaraanKeluar(): void {
    console.log("\n=== MENU KENDARAAN KELUAR ===");
    console.log("Fitur kendaraan keluar dijalankan.");
    1
    // Input ID karcis
    const idKarcis: string = readline.question("Masukkan ID karcis: ").trim().toUpperCase();

    // Cari ID karcis di array (hanya yang masih terparkir)
    let kendaraan: Kendaraan | undefined = undefined;

    for (const k of dataKendaraan) {
        if (k.id === idKarcis && k.status === "Terparkir") {
            kendaraan = k;
            break;
        }
    }

    // Data karcis ditemukan?
    if (kendaraan === undefined) {
        console.log("Pesan : karcis tidak ditemukan");
        return;
    }

    // Input dan validasi jam keluar
    const jamKeluar: string = readline.question("Masukkan jam keluar (HH:MM): ").trim();

    if (!jamValid(jamKeluar)) {
        console.log("Pesan : format jam tidak valid");
        return;
    }

    // Ubah jam masuk & keluar ke menit
const [jamMasukJam, jamMasukMenit] = kendaraan.jamMasuk.split(":").map(Number) as [number, number];
const [jamKeluarJam, jamKeluarMenit] = jamKeluar.split(":").map(Number) as [number, number];

const menitMasuk: number = jamMasukJam * 60 + jamMasukMenit;
let menitKeluar: number = jamKeluarJam * 60 + jamKeluarMenit;

    // Jika jam keluar < jam masuk, tambahkan 24 x 60 menit
    if (menitKeluar < menitMasuk) {
        menitKeluar += 24 * 60;
    }

    // Hitung selisih menit dan durasi parkir
    const selisihMenit: number = menitKeluar - menitMasuk;
    const durasiParkir: number = Math.max(1, Math.ceil(selisihMenit / 60));

    // Input dan validasi jenis kendaraan
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Sepeda Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis: string = readline.question("Pilih jenis kendaraan (1-3): ").trim();

    let jenisKendaraan: string;
    let tarifParkir: number;
    let dendaKarcisHilang: number;

    // Hitung tarif dan tentukan denda sesuai jenis kendaraan
    switch (pilihanJenis) {
        case "1":
            jenisKendaraan = "Sepeda Motor";
            tarifParkir = 3000 + (durasiParkir - 1) * 1000;
            dendaKarcisHilang = 10000;
            break;
        case "2":
            jenisKendaraan = "Mobil";
            tarifParkir = 5000 + (durasiParkir - 1) * 2000;
            dendaKarcisHilang = 15000;
            break;
        case "3":
            jenisKendaraan = "Truk/Bus";
            tarifParkir = 7000 + (durasiParkir - 1) * 3000;
            dendaKarcisHilang = 20000;
            break;
        default:
            console.log("Pesan : jenis kendaraan tidak valid");
            return;
    }

    // Apakah karcis hilang?
    let karcisHilang: boolean = false;
    let inputHilang: string = "";

    while (inputHilang !== "Y" && inputHilang !== "T") {
        inputHilang = readline.question("Apakah karcis hilang? (Y/T): ").trim().toUpperCase();

        if (inputHilang !== "Y" && inputHilang !== "T") {
            console.log("Pesan : masukkan Y (ya) atau T (tidak)");
        }
    }

    karcisHilang = inputHilang === "Y";
    const denda: number = karcisHilang ? dendaKarcisHilang : 0;

    // Sub total = tarif parkir + denda
    const subTotal: number = tarifParkir + denda;

    // Apakah ada member?
    let inputMember: string = "";

    while (inputMember !== "Y" && inputMember !== "T") {
        inputMember = readline.question("Apakah member? (Y/T): ").trim().toUpperCase();

        if (inputMember !== "Y" && inputMember !== "T") {
            console.log("Pesan : masukkan Y (ya) atau T (tidak)");
        }
    }

    const diskon: number = inputMember === "Y" ? 0.1 * subTotal : 0;

    // Total bayar = sub total - diskon
    const totalBayar: number = subTotal - diskon;

    // Cetak struk keluar
    const rp = (angka: number): string => "Rp " + angka.toLocaleString("id-ID");

    console.log("\n========== STRUK KELUAR ==========");
    console.log(`Petugas         : ${namaPetugas}`);
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jenis Kendaraan : ${jenisKendaraan}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jam Keluar      : ${jamKeluar}`);
    console.log(`Durasi Parkir   : ${durasiParkir} jam`);
    console.log(`Tarif Parkir    : ${rp(tarifParkir)}`);
    console.log(`Denda           : ${rp(denda)}`);
    console.log(`Sub Total       : ${rp(subTotal)}`);
    console.log(`Diskon Member   : ${rp(diskon)}`);
    console.log(`Total Bayar     : ${rp(totalBayar)}`);
    console.log("==================================");

    // Ubah status kendaraan menjadi keluar
    kendaraan.status = "Keluar";

    // Kembali ke menu utama (otomatis setelah fungsi selesai)
}

// ==========================================
// FITUR READ : LIHAT KENDARAAN TERPARKIR
// ==========================================

function lihatKendaraanTerparkir(): void {
    console.log("\n=== DATA KENDARAAN TERPARKIR ===");
    console.log("Menampilkan data kendaraan yang masih parkir.");

    // Ambil data kendaraan dari array
    // Filter data dengan status terparkir
    const kendaraanTerparkir: Kendaraan[] = [];

    for (const kendaraan of dataKendaraan) {
        if (kendaraan.status === "Terparkir") {
            kendaraanTerparkir.push(kendaraan);
        }
    }

    // Ada data kendaraan terparkir?
    if (kendaraanTerparkir.length === 0) {
        // Tidak: tampilkan pesan
        console.log("Pesan : tidak ada kendaraan yang sedang terparkir");
        return;
    }

    // Ya: tampilkan tabel setiap kendaraan (ID karcis, plat nomor, jenis kendaraan)
    console.log("\n================================================");
    console.log(`${"No".padEnd(4)}${"ID Karcis".padEnd(12)}${"Plat Nomor".padEnd(15)}${"Jenis Kendaraan"}`);
    console.log("================================================");

    let nomor: number = 1;

    for (const kendaraan of kendaraanTerparkir) {
        console.log(
            `${String(nomor).padEnd(4)}` +
            `${kendaraan.id.padEnd(12)}` +
            `${kendaraan.plat.padEnd(15)}` +
            `${kendaraan.jenisKendaraan}`
        );
        nomor++;
    }

    console.log("================================================");
    console.log(`Total kendaraan terparkir : ${kendaraanTerparkir.length}`);

    // Tampilkan menu utama (otomatis setelah fungsi selesai)
}

// ==========================================
// FITUR UPDATE: UBAH DATA KARCIS
// ==========================================
function updateDataKarcis(): void {
    console.log("\n=== UPDATE DATA KARCIS ===");
    console.log("Fitur update data karcis dijalankan.");

    // Input ID karcis
    const idKarcis: string = readline.question("Masukkan ID karcis: ").trim().toUpperCase();

    // Cari ID karcis di array (hanya yang masih terparkir)
    let kendaraan: Kendaraan | undefined = undefined;

    for (const k of dataKendaraan) {
        if (k.id === idKarcis && k.status === "Terparkir") {
            kendaraan = k;
            break;
        }
    }

    // Data karcis ditemukan?
    if (kendaraan === undefined) {
        console.log("Pesan : karcis tidak ditemukan");
        return;
    }

    // Tampilkan data karcis saat ini
    console.log("\n========== DATA KARCIS SAAT INI ==========");
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log("==========================================");
    console.log("Kosongkan input (tekan Enter) jika data tidak ingin diubah.");

    // Input dan validasi plat nomor baru
    const platBaru: string = readline.question("Masukkan plat nomor baru: ").trim().toUpperCase();

    if (platBaru !== "" && platBaru !== kendaraan.plat && masihTerparkir(platBaru)) {
        console.log("Pesan : kendaraan masih terparkir");
        return;
    }

    // Input dan validasi jam masuk baru
    const jamMasukBaru: string = readline.question("Masukkan jam masuk baru (HH:MM): ").trim();

    if (jamMasukBaru !== "" && !jamValid(jamMasukBaru)) {
        console.log("Pesan : format jam tidak valid");
        return;
    }

    // Tampilkan dan validasi pilihan jenis kendaraan baru
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis: string = readline.question("Pilih jenis kendaraan baru (1-3): ").trim();

    // Tentukan jenis kendaraan sesuai pilihan
    let jenisKendaraanBaru: string = kendaraan.jenisKendaraan;

    switch (pilihanJenis) {
        case "":
            break;
        case "1":
            jenisKendaraanBaru = "Motor";
            break;
        case "2":
            jenisKendaraanBaru = "Mobil";
            break;
        case "3":
            jenisKendaraanBaru = "Truk/Bus";
            break;
        default:
            console.log("Pesan : pilihan jenis kendaraan tidak valid");
            return;
    }

    // Simpan perubahan ke objek di array (ID dan status tidak diubah)
    if (platBaru !== "") {
        kendaraan.plat = platBaru;
    }

    if (jamMasukBaru !== "") {
        kendaraan.jamMasuk = jamMasukBaru;
    }

    kendaraan.jenisKendaraan = jenisKendaraanBaru;

    // Cetak data karcis setelah diperbarui
    console.log("\n====== DATA KARCIS SETELAH UPDATE ======");
    console.log(`Petugas         : ${namaPetugas}`);
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log("=========================================");
    console.log("Pesan : data karcis berhasil diperbarui");

    // Kembali ke menu utama (otomatis setelah fungsi selesai)
}

// ==========================================
// FITUR DELETE: MENGHAPUS DATA KENDARAAN KELUAR
// ==========================================
function hapusDataKendaraanKeluar(): void {
    console.log("\n=== HAPUS DATA KENDARAAN KELUAR ===");
    console.log("Fitur hapus data kendaraan keluar dijalankan.");

    // Input ID karcis
    const idKarcis: string = readline.question("Masukkan ID karcis: ").trim().toUpperCase();

    // Cari ID karcis di array (semua status)
    let kendaraan: Kendaraan | undefined = undefined;

    for (const k of dataKendaraan) {
        if (k.id === idKarcis) {
            kendaraan = k;
            break;
        }
    }

    // Data karcis ditemukan?
    if (kendaraan === undefined) {
        console.log("Pesan : data tidak ditemukan");
        return;
    }

    // Status kendaraan sudah keluar?
    if (kendaraan.status !== "Keluar") {
        console.log("Pesan : kendaraan masih terparkir, data tidak dapat dihapus");
        return;
    }

    // Tampilkan data yang akan dihapus
    console.log("\n========== DATA YANG AKAN DIHAPUS ==========");
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log(`Status          : ${kendaraan.status}`);
    console.log("============================================");

    // Konfirmasi penghapusan
    let inputKonfirmasi: string = "";

    while (inputKonfirmasi !== "Y" && inputKonfirmasi !== "T") {
        inputKonfirmasi = readline.question("Yakin ingin menghapus data ini? (Y/T): ").trim().toUpperCase();

        if (inputKonfirmasi !== "Y" && inputKonfirmasi !== "T") {
            console.log("Pesan : masukkan Y (ya) atau T (tidak)");
        }
    }

    if (inputKonfirmasi === "T") {
        console.log("Pesan : penghapusan data dibatalkan");
        return;
    }

    // Hapus objek dari array
    const indeks: number = dataKendaraan.indexOf(kendaraan);
    dataKendaraan.splice(indeks, 1);

    // Tampilkan pesan data berhasil dihapus
    console.log("Pesan : data kendaraan keluar berhasil dihapus");

    // Kembali ke menu utama (otomatis setelah fungsi selesai)
}

// Variabel pilihan menu
let pilihan: number;

// Perulangan menu utama
do {
    console.log("\n==================================");
    console.log("     SISTEM KARCIS PARKIR DIGITAL");
    console.log("==================================");
    console.log("1. Kendaraan Masuk");
    console.log("2. Kendaraan Keluar");
    console.log("3. Lihat Kendaraan Terparkir");
    console.log("4. Update Data Karcis");
    console.log("5. Hapus Data Kendaraan Keluar");
    console.log("6. Keluar");
    console.log("==================================");

    // Input pilihan pengguna
    pilihan = readline.questionInt("Masukkan pilihan menu (1-6): ");

    // Validasi pilihan menu
    if (pilihan >= 1 && pilihan <= 6) {

        // Menjalankan menu berdasarkan pilihan
        switch (pilihan) {
            case 1:
                kendaraanMasuk();
                break;

            case 2:
                kendaraanKeluar();
                break;

            case 3:
                lihatKendaraanTerparkir();
                break;

            case 4:
                updateDataKarcis();
                break;

            case 5:
                hapusDataKendaraanKeluar();
                break;

            case 6:
                console.log("\nTerima kasih telah menggunakan");
                console.log("Sistem Karcis Parkir Digital.");
                break;
        }

    } else {
        // Pesan jika pilihan tidak valid
        console.log("\nPilihan tidak valid!");
        console.log("Silakan masukkan angka 1 sampai 6.");
    }

} while (pilihan !== 6);

// Program selesai
console.log("\nProgram selesai.");