<?php
include 'koneksi.php';

// Cek apakah ada ID dan Status yang dikirim lewat link
if (isset($_GET['id']) && isset($_GET['status'])) {
    
    $id = $_GET['id'];
    $status = $_GET['status'];

    // Update database
    $query = "UPDATE bookings SET status = '$status' WHERE id = '$id'";

    if (mysqli_query($koneksi, $query)) {
        // Balik lagi ke halaman admin
        header("Location: ../admin/index.php");
    } else {
        echo "Gagal mengubah status: " . mysqli_error($koneksi);
    }
}
?>