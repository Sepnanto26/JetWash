// Inisialisasi Library AOS (Animate On Scroll)
// Ini akan berjalan otomatis saat website dibuka
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,      // Durasi animasi (0.8 detik)
        easing: 'ease-in-out', // Gerakan halus
        once: true,         // Animasi hanya terjadi sekali saat scroll ke bawah
        offset: 100         // Animasi mulai 100px sebelum elemen muncul
    });
});

// Fungsi Booking WA (Tetap Ada)
function pesanCuci(e) {
    e.preventDefault();
    const nomorWA = "6281234567890"; // Ganti No WA
    
    // Cek apakah elemen ada sebelum mengambil value (untuk menghindari error di halaman lain)
    let nama = document.getElementById('nama') ? document.getElementById('nama').value : '';
    let mobil = document.getElementById('mobil') ? document.getElementById('mobil').value : '';
    let paket = document.getElementById('paket') ? document.getElementById('paket').value : '';
    
    // Cek inputan tambahan (ukuran/waktu) jika ada
    let tambahan = "";
    if(document.getElementById('ukuran')) tambahan += `📏 Ukuran: ${document.getElementById('ukuran').value}%0A`;
    if(document.getElementById('jam')) tambahan += `⏰ Jam: ${document.getElementById('jam').value}%0A`;
    if(document.getElementById('tanggal')) tambahan += `📅 Tanggal: ${document.getElementById('tanggal').value}%0A`;
    if(document.getElementById('waktu')) tambahan += `📅 Waktu: ${document.getElementById('waktu').value}%0A`;

    let pesan = `Halo Admin Kebagusan Car Wash, saya mau booking:%0A%0A` +
                `👤 Nama: ${nama}%0A` +
                `🚗 Mobil: ${mobil}%0A` +
                `✨ Paket: ${paket}%0A` +
                tambahan + 
                `%0AMohon info antrian. Terima kasih.`;

    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
}

// Fungsi Booking Salon Interior (Khusus Halaman Interior)
function pesanInterior(e) {
    e.preventDefault();
    const nomorWA = "6281234567890";
    let nama = document.getElementById('nama').value;
    let mobil = document.getElementById('mobil').value;
    let paket = document.getElementById('paket').value;
    let waktu = document.getElementById('waktu').value;

    let pesan = `Halo Admin, saya mau booking Salon Interior:%0A%0A👤 Nama: ${nama}%0A🚗 Mobil: ${mobil}%0A🛋️ Paket: ${paket}%0A📅 Waktu: ${waktu}`;
    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
}

// Fungsi Booking Poles (Khusus Halaman Poles)
function pesanPoles(e) {
    e.preventDefault();
    const nomorWA = "6281234567890";
    let nama = document.getElementById('nama').value;
    let mobil = document.getElementById('mobil').value;
    let paket = document.getElementById('paket').value;
    let tanggal = document.getElementById('tanggal').value;

    let pesan = `Halo Admin, saya mau booking Poles Body:%0A%0A👤 Nama: ${nama}%0A🚗 Mobil: ${mobil}%0A✨ Paket: ${paket}%0A📅 Tanggal: ${tanggal}`;
    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
}