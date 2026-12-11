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
// (fungsi dengan parameter, return boolean)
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

// Hitung durasi parkir (jam) dari jam masuk dan jam keluar
// (fungsi dengan parameter, return number hasil hitung)
function hitungDurasi(jamMasuk: string, jamKeluar: string): number {
    // Ubah jam masuk & keluar ke menit
    const [jamMasukJam, jamMasukMenit] = jamMasuk.split(":").map(Number) as [number, number];
    const [jamKeluarJam, jamKeluarMenit] = jamKeluar.split(":").map(Number) as [number, number];

    const menitMasuk: number = jamMasukJam * 60 + jamMasukMenit;
    let menitKeluar: number = jamKeluarJam * 60 + jamKeluarMenit;

    // Jika jam keluar < jam masuk, tambahkan 24 x 60 menit
    if (menitKeluar < menitMasuk) {
        menitKeluar += 24 * 60;
    }

    // Hitung selisih menit
    const selisihMenit: number = menitKeluar - menitMasuk;

    // Jam penuh = selisih menit / 60 (dibulatkan ke bawah)
    let jamPenuh: number = selisihMenit;
    jamPenuh /= 60;
    jamPenuh = Math.floor(jamPenuh);

    // Sisa menit > 0 berarti dibulatkan ke atas satu jam (sama dengan Math.ceil)
    const sisaMenit: number = selisihMenit % 60;
    let durasi: number = jamPenuh;

    if (sisaMenit > 0) {
        durasi += 1;
    }

    // Minimal durasi parkir 1 jam
    return Math.max(1, durasi);
}

// Hitung diskon member 10% dari sub total
// (fungsi dengan parameter, return number hasil hitung)
function hitungDiskon(subTotal: number, member: boolean): number {
    let diskon: number = 0;

    if (member) {
        diskon = subTotal;
        diskon *= 0.1;
    }

    return diskon;
}

// Hitung total bayar = sub total - diskon
// (fungsi dengan parameter, return number hasil hitung)
function hitungTotalBayar(subTotal: number, diskon: number): number {
    let totalBayar: number = subTotal;
    totalBayar -= diskon;

    return totalBayar;
}

// ==========================================
// FITUR CREATE: KENDARAAN MASUK
// ==========================================
// (fungsi tanpa parameter, tanpa return / void)
function kendaraanMasuk(): void {
    console.log("\n====== MENU KENDARAAN MASUK ======");

    // Input dan validasi plat nomor
    const plat: string = readline.question("Masukkan plat nomor: ").trim().toUpperCase();

    if (plat === "") {
        console.log("Pesan : Plat nomor wajib diisi");
        return;
    }

    if (masihTerparkir(plat)) {
        console.log("Pesan : Kendaraan masih terparkir");
        return;
    }

    // Input dan validasi jam masuk
    const jamMasuk: string = readline.question("Masukkan jam masuk (HH:MM): ").trim();

    if (!jamValid(jamMasuk)) {
        console.log("Pesan : Format jam tidak valid");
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
            console.log("Pesan : Pilihan jenis kendaraan tidak valid");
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
    console.log("\n========== STRUK MASUK ===========");
    console.log(`Petugas         : ${namaPetugas}`);
    console.log(`ID Karcis       : ${kendaraanBaru.id}`);
    console.log(`Plat Nomor      : ${kendaraanBaru.plat}`);
    console.log(`Jam Masuk       : ${kendaraanBaru.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraanBaru.jenisKendaraan}`);
    console.log("==================================");
}

// ==========================================
// FITUR CREATE: KENDARAAN KELUAR
// ==========================================
function kendaraanKeluar(): void {
    console.log("\n===== MENU KENDARAAN KELUAR ======");

    // Input ID karcis
    const idKarcis: string = readline.question("Masukkan ID karcis: ").trim().toUpperCase();

    // Cari ID karcis di array (hanya yang masih terparkir)
    const kendaraan: Kendaraan | undefined = dataKendaraan.find(
        (k: Kendaraan): boolean => k.id === idKarcis && k.status === "Terparkir"
    );

    // Data karcis ditemukan?
    if (kendaraan === undefined) {
        console.log("Pesan : Karcis tidak ditemukan");
        return;
    }

    // Input dan validasi jam keluar
    const jamKeluar: string = readline.question("Masukkan jam keluar (HH:MM): ").trim();

    if (!jamValid(jamKeluar)) {
        console.log("Pesan : Format jam tidak valid");
        return;
    }

    // Hitung durasi parkir
    const durasiParkir: number = hitungDurasi(kendaraan.jamMasuk, jamKeluar);

    // Input dan validasi jenis kendaraan
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Sepeda Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis: string = readline.question("Pilih jenis kendaraan (1-3): ").trim();

    // Validasi jenis kendaraan sebelum lanjut ke pertanyaan karcis hilang
    if (!(pilihanJenis === "1" || pilihanJenis === "2" || pilihanJenis === "3")) {
        console.log("Pesan : Jenis kendaraan tidak valid");
        return;
    }

    // Apakah karcis hilang?
    let inputHilang: string = "";

    while (inputHilang !== "Y" && inputHilang !== "T") {
        inputHilang = readline.question("Apakah karcis hilang? (Y/T): ").trim().toUpperCase();

        if (inputHilang !== "Y" && inputHilang !== "T") {
            console.log("Pesan : Masukkan Y (ya) atau T (tidak)");
        }
    }

    const karcisHilang: boolean = inputHilang === "Y";

    let jenisKendaraan: string;
    let tarifParkir: number;
    let denda: number;

    // Tentukan tarif parkir dan denda: switch > if > if
    switch (pilihanJenis) {                                   // Level 1
        case "1":
            jenisKendaraan = "Sepeda Motor";
            if (durasiParkir === 1) {                         // Level 2
                tarifParkir = 3000;
                if (karcisHilang) {                           // Level 3
                    denda = 10000;
                } else {
                    denda = 0;
                }
            } else {
                tarifParkir = 3000 + (durasiParkir - 1) * 1000;
                if (karcisHilang) {                           // Level 3
                    denda = 10000;
                } else {
                    denda = 0;
                }
            }
            break;
        case "2":
            jenisKendaraan = "Mobil";
            if (durasiParkir === 1) {                         // Level 2
                tarifParkir = 5000;
                if (karcisHilang) {                           // Level 3
                    denda = 15000;
                } else {
                    denda = 0;
                }
            } else {
                tarifParkir = 5000 + (durasiParkir - 1) * 2000;
                if (karcisHilang) {                           // Level 3
                    denda = 15000;
                } else {
                    denda = 0;
                }
            }
            break;
        case "3":
            jenisKendaraan = "Truk/Bus";
            if (durasiParkir === 1) {                         // Level 2
                tarifParkir = 7000;
                if (karcisHilang) {                           // Level 3
                    denda = 20000;
                } else {
                    denda = 0;
                }
            } else {
                tarifParkir = 7000 + (durasiParkir - 1) * 3000;
                if (karcisHilang) {                           // Level 3
                    denda = 20000;
                } else {
                    denda = 0;
                }
            }
            break;
        default:
            console.log("Pesan : Jenis kendaraan tidak valid");
            return;
    }

    // Sub total = tarif parkir + denda
    const subTotal: number = tarifParkir + denda;

    // Apakah ada member?
    let inputMember: string = "";

    while (inputMember !== "Y" && inputMember !== "T") {
        inputMember = readline.question("Apakah member? (Y/T): ").trim().toUpperCase();

        if (inputMember !== "Y" && inputMember !== "T") {
            console.log("Pesan : Masukkan Y (ya) atau T (tidak)");
        }
    }

    // Diskon member 10% dari sub total (0 jika bukan member)
    const diskon: number = hitungDiskon(subTotal, inputMember === "Y");

    // Total bayar = sub total - diskon
    const totalBayar: number = hitungTotalBayar(subTotal, diskon);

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
// Fungsi enter untuk menahan program sampai pengguna menekan Enter,
function tekanEnter(): void {
    readline.question("\nTekan Enter untuk kembali ke menu utama...");
}

// Menampilkan daftar kendaraan yang statusnya masih "Terparkir"
function lihatKendaraanTerparkir(): void {
    console.log("\n=========== DATA KENDARAAN TERPARKIR ===========");
    console.log("Menampilkan data kendaraan yang masih parkir.");

    // Menyaring data kendaraan berdasarkan status
    const kendaraanTerparkir: Kendaraan[] = dataKendaraan.filter(
        (k: Kendaraan): boolean => k.status === "Terparkir"
    );

    if (kendaraanTerparkir.length === 0) {
        console.log("Pesan : Tidak ada kendaraan yang sedang terparkir");
        tekanEnter();
        return;
    }

    // Menampilkan header tabel
    console.log("\n================================================");
    console.log(`${"No".padEnd(4)}${"ID Karcis".padEnd(12)}${"Plat Nomor".padEnd(15)}${"Jenis Kendaraan"}`);
    console.log("================================================");

    // Menampilkan setiap kendaraan sebagai satu baris tabel (for klasik dengan indeks)
    for (let i: number = 0; i < kendaraanTerparkir.length; i++) {
        const kendaraan: Kendaraan = kendaraanTerparkir[i]!;

        console.log(
            `${String(i + 1).padEnd(4)}` +
            `${kendaraan.id.padEnd(12)}` +
            `${kendaraan.plat.padEnd(15)}` +
            `${kendaraan.jenisKendaraan}`
        );
    }

    // Menampilkan total kendaraan
    console.log("================================================");
    console.log(`Total kendaraan terparkir : ${kendaraanTerparkir.length}`);

    tekanEnter(); // tunggu Enter sebelum kembali ke menu
}

// ==========================================
// FITUR UPDATE: UBAH DATA KARCIS
// ==========================================
function updateDataKarcis(): void {
    console.log("\n=========== UPDATE DATA KARCIS ===========");

    // Input ID karcis
    const idKarcis: string = readline.question("Masukkan ID karcis: ").trim().toUpperCase();

    // Cari data di array berdasarkan ID karcis dan status Terparkir
    const kendaraan: Kendaraan | undefined = dataKendaraan.find(
        (k: Kendaraan): boolean => k.id === idKarcis && k.status === "Terparkir"
    );

    // Data karcis ditemukan?
    if (kendaraan === undefined) {
        // Tidak: tampilkan pesan
        console.log("Pesan : Data karcis tidak ditemukan");
        return;
    }

    // Ya: tampilkan data lama (plat, jenis kendaraan, jam masuk)
    console.log("\n========== DATA KARCIS SAAT INI ==========");
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log("==========================================");

    // Input plat nomor baru
    const platBaru: string = readline.question("Masukkan plat nomor baru: ").trim().toUpperCase();

    // Apakah plat nomor baru terisi?
    if (platBaru === "") {
        // Tidak: tampilkan pesan
        console.log("Pesan : Plat nomor harus diisi");
        return;
    }

    // Ya: tampilkan dan input jenis kendaraan baru
    console.log("\nPilihan jenis kendaraan:");
    console.log("1. Sepeda Motor");
    console.log("2. Mobil");
    console.log("3. Truk/Bus");
    const pilihanJenis: string = readline.question("Pilih jenis kendaraan baru (1-3): ").trim();

    // Apakah input jenis kendaraan valid?
    let jenisKendaraanBaru: string;

    switch (pilihanJenis) {
        case "1":
            jenisKendaraanBaru = "Sepeda Motor";
            break;
        case "2":
            jenisKendaraanBaru = "Mobil";
            break;
        case "3":
            jenisKendaraanBaru = "Truk/Bus";
            break;
        default:
            // Tidak: tampilkan pesan
            console.log("Pesan : Jenis kendaraan tidak valid");
            return;
    }

    // Ya: input jam masuk baru
    const jamMasukBaru: string = readline.question("Masukkan jam masuk baru (HH:MM): ").trim();

    // Format jam baru valid?
    if (!jamValid(jamMasukBaru)) {
        // Tidak: tampilkan pesan
        console.log("Pesan : Format jam tidak valid");
        return;
    }

    // Ya: perbarui properti objek di array (plat nomor, jenis kendaraan, jam masuk)
    kendaraan.plat = platBaru;
    kendaraan.jenisKendaraan = jenisKendaraanBaru;
    kendaraan.jamMasuk = jamMasukBaru;

    // Tampilkan pesan data karcis berhasil diperbarui
    console.log("Pesan : Data karcis berhasil diperbarui");

    // Kembali ke menu utama (otomatis setelah fungsi selesai)
}

// ==========================================
// FITUR DELETE: MENGHAPUS DATA KENDARAAN KELUAR
// ==========================================
function hapusDataKendaraanKeluar(): void {
    console.log("\n== HAPUS DATA KENDARAAN KELUAR ==");
    console.log("Data kendaraan yang berstatus keluar.");

    // Ambil data kendaraan dengan status keluar
    const kendaraanKeluarList: Kendaraan[] = dataKendaraan.filter(
        (k: Kendaraan): boolean => k.status === "Keluar"
    );

    // Data kendaraan berstatus keluar?
    if (kendaraanKeluarList.length === 0) {
        // Tidak: tampilkan pesan
        console.log("Pesan : Tidak ada data yang dapat dihapus");
        return;
    }

    // Ya: tampilkan data kendaraan keluar (ID karcis dan plat nomor)
    console.log("\n==================================");
    console.log(`${"No".padEnd(4)}${"ID Karcis".padEnd(12)}${"Plat Nomor"}`);
    console.log("==================================");

    let nomor: number = 1;

    for (const k of kendaraanKeluarList) {
        console.log(
            `${String(nomor).padEnd(4)}` +
            `${k.id.padEnd(12)}` +
            `${k.plat}`
        );
        nomor++;
    }

    console.log("==================================");

    // Input ID karcis yang akan dihapus
    const idKarcis: string = readline.question("Masukkan ID karcis yang akan dihapus: ").trim().toUpperCase();

    // Cari data dengan ID cocok dan status = keluar
    const kendaraan: Kendaraan | undefined = dataKendaraan.find(
        (k: Kendaraan): boolean => k.id === idKarcis && k.status === "Keluar"
    );

    // Data ditemukan dan boleh dihapus?
    if (kendaraan === undefined) {
        console.log("Pesan : Data tidak ditemukan atau kendaraan belum keluar");
        return;
    }

    // Tampilkan data yang akan dihapus
    console.log("\n======== DATA YANG AKAN DIHAPUS ========");
    console.log(`ID Karcis       : ${kendaraan.id}`);
    console.log(`Plat Nomor      : ${kendaraan.plat}`);
    console.log(`Jam Masuk       : ${kendaraan.jamMasuk}`);
    console.log(`Jenis Kendaraan : ${kendaraan.jenisKendaraan}`);
    console.log(`Status          : ${kendaraan.status}`);
    console.log("========================================");

    // Konfirmasi hapus?
    let inputKonfirmasi: string = "";

    while (inputKonfirmasi !== "Y" && inputKonfirmasi !== "T") {
        inputKonfirmasi = readline.question("Yakin ingin menghapus data ini? (Y/T): ").trim().toUpperCase();

        if (inputKonfirmasi !== "Y" && inputKonfirmasi !== "T") {
            console.log("Pesan : Masukkan Y (ya) atau T (tidak)");
        }
    }

    if (inputKonfirmasi === "T") {
        console.log("Pesan : Penghapusan dibatalkan");
        return;
    }

    // Hapus elemen array: dataKendaraan.splice(indeks, 1)
    const indeks: number = dataKendaraan.findIndex(
        (k: Kendaraan): boolean => k === kendaraan
    );
    dataKendaraan.splice(indeks, 1);

    // Tampilkan pesan data berhasil dihapus
    console.log("Pesan : Data kendaraan berhasil dihapus");

    // Kembali ke menu utama (otomatis setelah fungsi selesai)
}

// ==========================================
// FITUR SEARCH: CARI DATA KENDARAAN
// ==========================================
function cariDataKendaraan(): void {
    console.log("\n====== CARI DATA KENDARAAN ======");

    // Input plat nomor yang dicari
    const kataKunci: string = readline.question("Masukkan plat nomor yang dicari: ").trim().toUpperCase();

    // Apakah plat nomor terisi?
    if (kataKunci === "") {
        // Tidak: tampilkan pesan
        console.log("Pesan : Plat nomor wajib diisi");
        return;
    }

    // Cari data di array berdasarkan plat nomor (semua status)
    const hasilPencarian: Kendaraan[] = dataKendaraan.filter(
        (k: Kendaraan): boolean => k.plat.includes(kataKunci)
    );

    // Data kendaraan ditemukan?
    if (hasilPencarian.length === 0) {
        // Tidak: tampilkan pesan
        console.log("Pesan : Data kendaraan tidak ditemukan");
        return;
    }

    // Ya: tampilkan tabel setiap kendaraan (ID karcis, plat nomor, jenis kendaraan, jam masuk, status)
    console.log("\n=======================================================================");
    console.log(
        `${"No".padEnd(4)}${"ID Karcis".padEnd(12)}${"Plat Nomor".padEnd(15)}` +
        `${"Jenis Kendaraan".padEnd(18)}${"Jam Masuk".padEnd(11)}${"Status"}`
    );
    console.log("=======================================================================");

    let nomor: number = 1;

    // Menampilkan setiap hasil dengan forEach
    hasilPencarian.forEach((k: Kendaraan): void => {
        console.log(
            `${String(nomor).padEnd(4)}` +
            `${k.id.padEnd(12)}` +
            `${k.plat.padEnd(15)}` +
            `${k.jenisKendaraan.padEnd(18)}` +
            `${k.jamMasuk.padEnd(11)}` +
            `${k.status}`
        );
        nomor++;
    });

    console.log("=======================================================================");
    console.log(`Total data ditemukan : ${hasilPencarian.length}`);

    // Kembali ke menu utama (otomatis setelah fungsi selesai)
}

// Variabel pilihan menu
let pilihan: number;

// Perulangan menu utama
do {
    console.log("\n==================================");
    console.log("  SISTEM KARCIS PARKIR DIGITAL");
    console.log("==================================");
    console.log("1. Kendaraan Masuk");
    console.log("2. Kendaraan Keluar");
    console.log("3. Lihat Kendaraan Terparkir");
    console.log("4. Update Data Karcis");
    console.log("5. Hapus Data Kendaraan Keluar");
    console.log("6. Cari Data Kendaraan");
    console.log("7. Keluar");
    console.log("==================================");

    // Input pilihan pengguna
    pilihan = readline.questionInt("Masukkan pilihan menu (1-7): ");

    // Validasi pilihan menu
    if (pilihan >= 1 && pilihan <= 7) {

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
                cariDataKendaraan();
                break;

            case 7:
                console.log("\nTerima kasih telah menggunakan");
                console.log("Sistem Karcis Parkir Digital.");
                break;
        }

    } else {
        // Pesan jika pilihan tidak valid
        console.log("\nPilihan tidak valid!");
        console.log("Silakan masukkan angka 1 sampai 7.");
    }

} while (pilihan !== 7);

// Program selesai
console.log("\nProgram selesai.");
