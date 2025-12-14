# 🚗 Kebagusan Car Wash Website

Website profil usaha dan sistem pemesanan online untuk **Kebagusan Car Wash**. Website ini dirancang dengan tampilan modern, premium, dan responsif (cocok untuk HP & Laptop).

Fitur utama adalah **Smart Booking Calculator** yang terintegrasi langsung dengan WhatsApp Admin.

## 🌟 Fitur Utama

1.  **Desain Modern & Premium:** Menggunakan efek *Glassmorphism* (transparan), *Parallax Background*, dan tipografi yang bersih.
2.  **Responsif (Mobile Friendly):** Tampilan otomatis menyesuaikan layar HP, Tablet, dan Desktop.
3.  **Animasi Halus:** Menggunakan library **AOS (Animate On Scroll)** membuat elemen bergerak saat di-scroll.
4.  **Halaman Detail Layanan:** Penjelasan mendalam untuk Cuci Hidrolik, Salon Interior, dan Poles Body.
5.  **Smart Booking System:**
    *   Kalkulator harga otomatis berdasarkan jenis layanan dan ukuran mobil.
    *   Formulir interaktif (Toggle Switch).
    *   Estimasi waktu pengerjaan otomatis.
6.  **WhatsApp Integration:** Data pemesanan dikirim langsung ke WhatsApp Admin dengan format teks yang rapi.

## 📂 Struktur Folder

Pastikan susunan file Anda seperti ini agar website berjalan lancar:

```text
kebagusan-carwash/
│
├── index.html               # Halaman Utama (Beranda)
├── layanan.html             # Katalog Menu Layanan
├── contact.html             # Halaman Kontak & Peta
├── booking.html             # Halaman Formulir Pemesanan & Kalkulator
│
├── detail-cuci.html         # Penjelasan Paket Cuci Hidrolik
├── detail-interior.html     # Penjelasan Paket Salon Interior
├── detail-poles.html        # Penjelasan Paket Poles Body
│
├── README.md                # Dokumentasi Proyek
│
└── assets/
    ├── css/
    │   └── style.css        # File Desain (Warna, Layout, Font)
    │
    └── js/
        ├── script.js        # Script untuk Animasi AOS Global
        └── script-booking.js # Logika Kalkulator Harga & Kirim WA

🚀 Cara Menjalankan (Di Komputer Sendiri)
1. Pastikan Anda memiliki VS Code.
2. Install Extension "Live Server" di VS Code.
3. Buka file index.html.
4. Klik kanan -> Open with Live Server.
5. Website akan terbuka di browser Anda.