<?php
// Aktifkan laporan error untuk debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

include 'koneksi.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    // Ambil Data
    $nama      = $_POST['nama'];
    $no_wa     = $_POST['no_hp'];
    $mobil     = $_POST['mobil'];
    $tanggal   = $_POST['tanggal'];
    $jam       = $_POST['jam'];
    $catatan   = $_POST['catatan'];
    
    // Pastikan total harga diambil, jika tidak ada set 0
    $total     = isset($_POST['total_harga_input']) ? $_POST['total_harga_input'] : 0;

    // Susun Layanan
    $layanan_list = [];
    if (isset($_POST['paket_cuci'])) { $layanan_list[] = "Cuci " . $_POST['paket_cuci']; }
    if (isset($_POST['paket_interior'])) { $layanan_list[] = "Interior " . $_POST['paket_interior']; }
    if (isset($_POST['paket_poles'])) { $layanan_list[] = "Poles " . $_POST['paket_poles']; }
    
    $paket_layanan = implode(", ", $layanan_list);
    if(empty($paket_layanan)) { $paket_layanan = "-"; }

    // QUERY SIMPAN (SAYA TAMBAHKAN total_harga DI SINI)
    $query = "INSERT INTO bookings (
                nama_pemilik, 
                no_wa, 
                jenis_mobil, 
                paket_layanan, 
                total_harga, 
                tanggal_booking, 
                jam_booking, 
                catatan, 
                status
              ) VALUES (
                '$nama', 
                '$no_wa', 
                '$mobil', 
                '$paket_layanan', 
                '$total', 
                '$tanggal', 
                '$jam', 
                '$catatan', 
                'Pending'
              )";

    // Eksekusi
    if (mysqli_query($koneksi, $query)) {
        echo "Berhasil"; 
    } else {
        // Jika gagal, kirim pesan error MySQL yang asli
        echo "Gagal Database: " . mysqli_error($koneksi);
    }
} else {
    echo "Invalid Request";
}
?>