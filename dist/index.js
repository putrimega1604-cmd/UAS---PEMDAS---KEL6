"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;z
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
const namaPetugas = "Kasir Pos 01";
const dataKendaraan = [];
let nomorUrut = 1;
// ==========================================
// FUNGSI BANTUAN
// ==========================================
// Cek array: apakah plat ada dan statusnya masih terparkir
function masihTerparkir(plat) {
    for (const kendaraan of dataKendaraan) {
        if (kendaraan.plat === plat && kendaraan.status === "Terparkir") {
            return true;
        }
    }
    return false;
}
// Format HH:MM dengan HH 00-23 dan MM 00-59
function jamValid(jam) {
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(jam);
}
// ==========================================
// FITUR CREATE: KENDARAAN MASUK
// ==========================================
function kendaraanMasuk() {
    console.log("\n=== MENU KENDARAAN MASUK ===");
    // 1. Input dan validasi plat nomor
    const plat = readline.question("Masukkan plat nomor: ").trim().toUpperCase();
    if (plat === "") {
        console.log("Pesan : plat nomor wajib diisi");
        return;
    }
    if (masihTerparkir(plat)) {
        console.log("Pesan : kendaraan masih terparkir");
        return;
    }
    // 2. Input dan validasi jam masuk
    const jamMasuk = readline.question("Masukkan jam masuk (HH:MM): ").trim();
    if (!jamValid(jamMasuk)) {
        console.log("Pesan : format jam tidak valid");
        return;
    }
    // 3. Tampilkan dan validasi pilihan jenis kendaraan
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis = readline.question("Pilih jenis kendaraan (1-3): ").trim();
    // 4. Tentukan jenis kendaraan sesuai pilihan
    let jenisKendaraan;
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
    // 5. Buat ID karcis otomatis
    const id = "KRC" + String(nomorUrut).padStart(3, "0");
    // 6. Bentuk objek kendaraan
    const kendaraanBaru = {
        id: id,
        plat: plat,
        jamMasuk: jamMasuk,
        jenisKendaraan: jenisKendaraan,
        status: "Terparkir"
    };
    // 7. Simpan objek ke array
    dataKendaraan.push(kendaraanBaru);
    nomorUrut++;
    // 8. Cetak struk masuk
    console.log("\n========== STRUK MASUK ==========");
    console.log(`Petugas         : ${namaPetugas}`);
    console.log(`ID Karcis       : ${kendaraanBaru.id}`);
    console.log(`Plat Nomor      : ${kendaraanBaru.plat}`);
    console.log(`Jam Masuk       : ${kendaraanBaru.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraanBaru.jenisKendaraan}`);
    console.log("=================================");
}
// Fungsi untuk kendaraan keluar
function kendaraanKeluar() {
    console.log("\n=== MENU KENDARAAN KELUAR ===");
    console.log("Fitur kendaraan keluar dijalankan.");
    // Codingan fitur kendaraan keluar diletakkan di sini
    // 1. Input ID karcis
    const idKarcis = readline.question("Masukkan ID karcis: ").trim().toUpperCase();
    // 2. Cari ID karcis di array (hanya yang masih terparkir)
    let kendaraan = undefined;
    for (const k of dataKendaraan) {
        if (k.id === idKarcis && k.status === "Terparkir") {
            kendaraan = k;
            break;
        }
    }
    // 3. Data karcis ditemukan?
    if (kendaraan === undefined) {
        console.log("Pesan : karcis tidak ditemukan");
        return;
    }
    // 4. Input dan validasi jam keluar
    const jamKeluar = readline.question("Masukkan jam keluar (HH:MM): ").trim();
    if (!jamValid(jamKeluar)) {
        console.log("Pesan : format jam tidak valid");
        return;
    }
    // 5. Ubah jam masuk & keluar ke menit
    const [jamMasukJam, jamMasukMenit] = kendaraan.jamMasuk.split(":").map(Number);
    const [jamKeluarJam, jamKeluarMenit] = jamKeluar.split(":").map(Number);
    const menitMasuk = jamMasukJam * 60 + jamMasukMenit;
    let menitKeluar = jamKeluarJam * 60 + jamKeluarMenit;
    // Jika jam keluar < jam masuk, tambahkan 24 x 60 menit
    if (menitKeluar < menitMasuk) {
        menitKeluar += 24 * 60;
    }
    // 6. Hitung selisih menit dan durasi parkir
    const selisihMenit = menitKeluar - menitMasuk;
    const durasiParkir = Math.max(1, Math.ceil(selisihMenit / 60));
    // 7. Input dan validasi jenis kendaraan
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Sepeda Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis = readline.question("Pilih jenis kendaraan (1-3): ").trim();
    let jenisKendaraan;
    let tarifParkir;
    let dendaKarcisHilang;
    // 8. Hitung tarif dan tentukan denda sesuai jenis kendaraan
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
    // 9. Apakah karcis hilang?
    let karcisHilang = false;
    let inputHilang = "";
    while (inputHilang !== "Y" && inputHilang !== "T") {
        inputHilang = readline.question("Apakah karcis hilang? (Y/T): ").trim().toUpperCase();
        if (inputHilang !== "Y" && inputHilang !== "T") {
            console.log("Pesan : masukkan Y (ya) atau T (tidak)");
        }
    }
    karcisHilang = inputHilang === "Y";
    const denda = karcisHilang ? dendaKarcisHilang : 0;
    // 10. Sub total = tarif parkir + denda
    const subTotal = tarifParkir + denda;
    // 11. Apakah ada member?
    let inputMember = "";
    while (inputMember !== "Y" && inputMember !== "T") {
        inputMember = readline.question("Apakah member? (Y/T): ").trim().toUpperCase();
        if (inputMember !== "Y" && inputMember !== "T") {
            console.log("Pesan : masukkan Y (ya) atau T (tidak)");
        }
    }
    const diskon = inputMember === "Y" ? 0.1 * subTotal : 0;
    // 12. Total bayar = sub total - diskon
    const totalBayar = subTotal - diskon;
    // 13. Cetak struk keluar
    const rp = (angka) => "Rp " + angka.toLocaleString("id-ID");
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
    // 14. Ubah status kendaraan menjadi keluar
    kendaraan.status = "Keluar";
    // 15. Kembali ke menu utama (otomatis setelah fungsi selesai)
}
// Fungsi untuk melihat kendaraan terparkir
function lihatKendaraanTerparkir() {
    console.log("\n=== DATA KENDARAAN TERPARKIR ===");
    console.log("Menampilkan data kendaraan yang masih parkir.");
    // Codingan fitur Read diletakkan di sini
    // 1. Ambil data kendaraan dari array
    // 2. Filter data dengan status terparkir
    const kendaraanTerparkir = [];
    for (const kendaraan of dataKendaraan) {
        if (kendaraan.status === "Terparkir") {
            kendaraanTerparkir.push(kendaraan);
        }
    }
    // 3. Ada data kendaraan terparkir?
    if (kendaraanTerparkir.length === 0) {
        // Tidak: tampilkan pesan
        console.log("Pesan : tidak ada kendaraan yang sedang terparkir");
        return;
    }
    // Ya: tampilkan tabel setiap kendaraan (ID karcis, plat nomor, jenis kendaraan)
    console.log("\n================================================");
    console.log(`${"No".padEnd(4)}${"ID Karcis".padEnd(12)}${"Plat Nomor".padEnd(15)}${"Jenis Kendaraan"}`);
    console.log("================================================");
    let nomor = 1;
    for (const kendaraan of kendaraanTerparkir) {
        console.log(`${String(nomor).padEnd(4)}` +
            `${kendaraan.id.padEnd(12)}` +
            `${kendaraan.plat.padEnd(15)}` +
            `${kendaraan.jenisKendaraan}`);
        nomor++;
    }
    console.log("================================================");
    console.log(`Total kendaraan terparkir : ${kendaraanTerparkir.length}`);
    // 4. Tampilkan menu utama (otomatis setelah fungsi selesai)
}
// ==========================================
// FITUR UPDATE: UBAH DATA KARCIS
// ==========================================
function updateDataKarcis() {
    console.log("\n=== UPDATE DATA KARCIS ===");
    console.log("Fitur update data karcis dijalankan.");
    // Codingan fitur Update diletakkan di sini
    // 1. Input ID karcis
    const idKarcis = readline.question("Masukkan ID karcis: ").trim().toUpperCase();
    // 2. Cari ID karcis di array (hanya yang masih terparkir)
    let kendaraan = undefined;
    for (const k of dataKendaraan) {
        if (k.id === idKarcis && k.status === "Terparkir") {
            kendaraan = k;
            break;
        }
    }
    // 3. Data karcis ditemukan?
    if (kendaraan === undefined) {
        console.log("Pesan : karcis tidak ditemukan");
        return;
    }
    // 4. Tampilkan data karcis saat ini
    console.log("\n========== DATA KARCIS SAAT INI ==========");
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log("==========================================");
    console.log("Kosongkan input (tekan Enter) jika data tidak ingin diubah.");
    // 5. Input dan validasi plat nomor baru
    const platBaru = readline.question("Masukkan plat nomor baru: ").trim().toUpperCase();
    if (platBaru !== "" && platBaru !== kendaraan.plat && masihTerparkir(platBaru)) {
        console.log("Pesan : kendaraan masih terparkir");
        return;
    }
    // 6. Input dan validasi jam masuk baru
    const jamMasukBaru = readline.question("Masukkan jam masuk baru (HH:MM): ").trim();
    if (jamMasukBaru !== "" && !jamValid(jamMasukBaru)) {
        console.log("Pesan : format jam tidak valid");
        return;
    }
    // 7. Tampilkan dan validasi pilihan jenis kendaraan baru
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis = readline.question("Pilih jenis kendaraan baru (1-3): ").trim();
    // 8. Tentukan jenis kendaraan sesuai pilihan
    let jenisKendaraanBaru = kendaraan.jenisKendaraan;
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
    // 9. Simpan perubahan ke objek di array (ID dan status tidak diubah)
    if (platBaru !== "") {
        kendaraan.plat = platBaru;
    }
    if (jamMasukBaru !== "") {
        kendaraan.jamMasuk = jamMasukBaru;
    }
    kendaraan.jenisKendaraan = jenisKendaraanBaru;
    // 10. Cetak data karcis setelah diperbarui
    console.log("\n====== DATA KARCIS SETELAH UPDATE ======");
    console.log(`Petugas         : ${namaPetugas}`);
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log("=========================================");
    console.log("Pesan : data karcis berhasil diperbarui");
    // 11. Kembali ke menu utama (otomatis setelah fungsi selesai)
}
// Fungsi untuk menghapus data kendaraan keluar
function hapusDataKendaraanKeluar() {
    console.log("\n=== HAPUS DATA KENDARAAN KELUAR ===");
    console.log("Fitur hapus data kendaraan keluar dijalankan.");
    // Codingan fitur Delete diletakkan di sini
}
// Variabel pilihan menu
let pilihan;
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
        // --- RANTAI IF 4 (Bonus Cash Voucher untuk Parkir Biaya Tinggi) ---
        // Operator Perbandingan: '>='
        if (totalBiayaDasar >= 100000) {
            bonusVoucher = 5000; // Potongan bonus Rp 5.000 jika biaya dasar melebihi 100rb
        }
        else {
            bonusVoucher = 0;
        }
        // Total Biaya Akhir Menggunakan Compound Operator dan Aritmatika
        // Biaya Parkir Akhir = (Denda yang sudah ada) + Biaya Dasar + Layanan - Diskon - Bonus
        totalBiayaParkir += (totalBiayaDasar + biayaLayananTambahan) - (jumlahDiskon + bonusVoucher);
        // ==========================================
        // 4. MENCETAK OUTUPUT / STRUK PARKIR DIGITAL
        // ==========================================
        console.log("==================================================");
        console.log("             STRUK KARCIS PARKIR DIGITAL          ");
        console.log("==================================================");
        console.log(` Petugas Pos       : ${namaPetugas}`);
        console.log(` Nomor Plat        : ${platNomor.toUpperCase()}`);
        console.log(` Jenis Kendaraan   : ${namaJenisKendaraan}`);
        console.log(` Durasi Parkir     : ${durasiParkir} Jam`);
        console.log(` Status Member     : ${isMember ? "Ya (Diskon 10%)" : "Tidak"}`);
        console.log(` Status Tiket      : ${isTiketHilang ? "HILANG (Dena Berlaku)" : "Ada"}`);
        console.log("--------------------------------------------------");
        console.log(` Biaya Dasar Parkir: Rp ${totalBiayaDasar.toLocaleString('id-ID')}`);
        console.log(` Biaya Denda Tiket : Rp ${isTiketHilang ? dendaTiketHilang.toLocaleString('id-ID') : 0}`);
        console.log(` Layanan Tambahan  : Rp ${biayaLayananTambahan.toLocaleString('id-ID')}`);
        console.log(` Potongan Diskon   : Rp -${jumlahDiskon.toLocaleString('id-ID')}`);
        console.log(` Bonus Potongan    : Rp -${bonusVoucher.toLocaleString('id-ID')}`);
        console.log("--------------------------------------------------");
        console.log(` TOTAL PEMBAYARAN  : Rp ${totalBiayaParkir.toLocaleString('id-ID')}`);
        console.log("==================================================");
        console.log("    Terima Kasih Telah Menggunakan Layanan Kami   ");
        console.log("==================================================\n");
        console.log("PEMBUATAN PR MEGA");
    }
    else {
        // Pesan jika pilihan tidak valid
        console.log("\nPilihan tidak valid!");
        console.log("Silakan masukkan angka 1 sampai 6.");
    }
} while (pilihan !== 6);
// Program selesai
console.log("\nProgram selesai.");
//# sourceMappingURL=index.js.map