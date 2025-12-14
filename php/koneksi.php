<?php
$host = "localhost";
$user = "root";
$pass = "";
// PERBAIKAN: Nama database disesuaikan dengan screenshot phpMyAdmin kamu
$db   = "jetwash_db"; 

$koneksi = mysqli_connect($host, $user, $pass, $db);

if (!$koneksi) {
    die("Koneksi Gagal: " . mysqli_connect_error());
}
?>