# SeaPay - Aplikasi Web Pembayaran Tagihan Multi-Layanan & Pengisian Pulsa

Aplikasi web frontend simulasi pembayaran berbagai tagihan rutin masyarakat Indonesia dan pengisian pulsa/paket data. Berjalan sepenuhnya di sisi klien (**client-side**) menggunakan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** dengan penyimpanan data lokal (**localStorage**).

Desain menggunakan tema warna **hijau/teal (`#0D9488`)** untuk kesan keuangan yang modern dan terpercaya, serta dioptimalkan untuk tampilan **Desktop** (NIM Ganjil).

## Identitas Mahasiswa
- **Nama:** Agriani Guningsih
- **NIM:** 231011403007 (Ganjil - Fokus Desktop)
- **Program Studi:** Teknik Informatika - Universitas Pamulang
- **link Demo:** https://agrianig3108.github.io/seapay/

## Cara Menjalankan
1. Unduh atau clone repository ini.
2. Buka file **`index.html`** langsung di browser modern (Google Chrome, Microsoft Edge, atau Firefox).
3. Tidak memerlukan server backend, database, maupun instalasi tambahan.

## Fitur yang Diimplementasikan
- **Beranda (`index.html`)**: Ringkasan saldo simulasi, tombol isi saldo dummy (+Rp500.000), akses cepat layanan, promo, dan tabel 5 transaksi terakhir.
- **Bayar Tagihan (`tagihan.html`)**: Pembayaran Listrik (PLN), Air (PDAM), Internet, dan Seminar/Event lengkap dengan validasi input dan tombol pilih ID dummy.
- **Biaya Kuliah / SPP (`spp.html`)**:
  - Pencarian berdasarkan **NIM** (12 digit) dengan tabel cicilan & *checkbox* multi-pilih yang menghitung total otomatis.
  - Pencarian langsung menggunakan **Kode Tagihan** (contoh: tagihan UTS/UAS).
- **Isi Pulsa & Paket Data (`pulsa.html`)**: Deteksi otomatis provider (Telkomsel, XL, Indosat, Tri, Smartfren, Axis) berdasarkan prefix nomor HP, pilihan nominal pulsa, paket data populer, dan preview sebelum bayar.
- **Riwayat Transaksi (`riwayat.html`)**: Tersimpan otomatis di `localStorage`, dilengkapi pencarian, filter kategori, grafik pengeluaran (**Chart.js**), lihat ulang struk, dan hapus riwayat.
- **3 Metode Pembayaran**:
  - **Virtual Account**: Nomor VA unik simulasi + tombol salin.
  - **QRIS**: Generate QR code otomatis (**QRCode.js**) + countdown timer 5 menit.
  - **Teller / Kasir**: Kode pembayaran simulasi.
- **Bukti Transaksi / Struk**: Bisa dicetak langsung (`window.print()`) dan diunduh sebagai PDF (**jsPDF**).
- **Fitur Tambahan**: Dark/Light Mode toggle, loading state realistis, validasi form real-time, dan notifikasi toast.

## Data Dummy untuk Pengujian
- **PLN (12 digit):** `512345678901`, `512345678902`, `512345678903`, `512345678904`, `512345678905`
- **PDAM (10 digit):** `8801122334`, `8801122335`, `8801122336`
- **Internet (12 digit):** `122334455667`, `122334455668`, `122334455669`
- **Seminar / Event:** `SEM2026TI01`, `EVT2026WEB2`, `CONF2026DEV`
- **NIM SPP (12 digit):** `231011403007`, `231011403008`, `231011403009`
- **Kode Tagihan SPP (UTS):** `986248962486438`

## Struktur Folder
```text
seapay/
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── data.js
├── index.html
├── tagihan.html
├── spp.html
├── pulsa.html
├── riwayat.html
└── README.md