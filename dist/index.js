"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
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
}
// Fungsi untuk melihat kendaraan terparkir
function lihatKendaraanTerparkir() {
    console.log("\n=== DATA KENDARAAN TERPARKIR ===");
    console.log("Menampilkan data kendaraan yang masih parkir.");
    // Codingan fitur Read diletakkan di sini
}
// Fungsi untuk update data karcis
function updateDataKarcis() {
    console.log("\n=== UPDATE DATA KARCIS ===");
    console.log("Fitur update data karcis dijalankan.");
    // Codingan fitur Update diletakkan di sini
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