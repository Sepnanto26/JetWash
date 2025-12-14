<?php
include '../php/koneksi.php';

// Cek koneksi
if (!$koneksi) { die("Koneksi database gagal."); }

// Ambil data booking, urutkan dari yang terbaru
$query = "SELECT * FROM bookings ORDER BY id DESC";
$result = mysqli_query($koneksi, $query);
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin - JetWash</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
        body { background: #f4f7f6; display: flex; min-height: 100vh; }
        
        .sidebar {
            width: 250px; background: #002a61; color: white; padding: 20px; position: fixed; height: 100%;
        }
        .logo { font-size: 1.5rem; font-weight: 800; margin-bottom: 40px; text-transform: uppercase; color: #ffb700; }
        .menu a {
            display: block; color: white; text-decoration: none; padding: 12px;
            margin-bottom: 10px; border-radius: 8px; transition: 0.3s;
        }
        .menu a:hover, .menu a.active { background: rgba(255,255,255,0.1); color: #ffb700; }
        .menu i { margin-right: 10px; width: 20px; }

        .content { margin-left: 250px; padding: 30px; width: 100%; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        
        /* CARD STATS */
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .stat-card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); display: flex; align-items: center; gap: 15px; }
        .stat-icon { width: 50px; height: 50px; background: #e3f2fd; color: #004aad; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
        
        /* TABLE */
        .table-container { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { padding: 15px; text-align: left; border-bottom: 1px solid #eee; font-size: 0.95rem; vertical-align: middle; }
        th { background: #f8f9fa; color: #555; font-weight: 600; }
        tr:hover { background: #f1f5f9; }
        
        .badge { padding: 5px 12px; border-radius: 50px; font-size: 0.8rem; font-weight: 600; display: inline-block; }
        .badge-pending { background: #fff3cd; color: #856404; border: 1px solid #ffeeba; }
        .badge-selesai { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }

        .btn-action { text-decoration: none; padding: 6px 10px; border-radius: 5px; font-size: 0.9rem; color: white; margin-right: 5px; display: inline-block; }
        .btn-wa { background: #25d366; }
        .btn-selesai { background: #004aad; } /* Tombol Biru */
        .btn-selesai:hover { background: #003366; }
        .btn-hapus { background: #dc3545; }
    </style>
</head>
<body>

    <div class="sidebar">
        <div class="logo">JETWASH ADMIN</div>
        <div class="menu">
            <a href="index.php" class="active"><i class="fas fa-home"></i> Dashboard</a>
            <a href="../index.html" target="_blank"><i class="fas fa-globe"></i> Lihat Website</a>
        </div>
    </div>

    <div class="content">
        <div class="header">
            <h2>Daftar Booking Masuk</h2>
        </div>

        <!-- STATS -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-list"></i></div>
                <div class="stat-info">
                    <h3><?php echo mysqli_num_rows($result); ?></h3>
                    <p>Total Pesanan</p>
                </div>
            </div>
        </div>

        <div class="table-container">
            <h3>Data Pesanan Terbaru</h3>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Pelanggan</th>
                        <th>Info Mobil</th>
                        <th>Layanan</th>
                        <th>Jadwal</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <?php 
                    $no = 1;
                    while ($row = mysqli_fetch_assoc($result)) { 
                    ?>
                    <tr>
                        <td><?php echo $no++; ?></td>
                        <td>
                            <strong><?php echo $row['nama_pemilik']; ?></strong><br>
                            <small class="text-muted"><i class="fab fa-whatsapp"></i> <?php echo $row['no_wa']; ?></small>
                        </td>
                        <td><?php echo $row['jenis_mobil']; ?></td>
                        <td><?php echo $row['paket_layanan']; ?></td>
                        <td>
                            <?php echo date('d M Y', strtotime($row['tanggal_booking'])); ?><br>
                            <span style="color:#004aad; font-weight:bold;"><?php echo $row['jam_booking']; ?></span>
                        </td>
                        <td>
                            <?php if($row['status'] == 'Pending') { ?>
                                <span class="badge badge-pending">Menunggu Bayar</span>
                            <?php } else { ?>
                                <span class="badge badge-selesai">✅ Selesai/Lunas</span>
                            <?php } ?>
                        </td>
                        <td>
                            <!-- 1. Tombol Hubungi WA -->
                            <a href="https://wa.me/<?php echo $row['no_wa']; ?>" target="_blank" class="btn-action btn-wa" title="Hubungi WA">
                                <i class="fab fa-whatsapp"></i>
                            </a>

                            <!-- 2. Tombol UBAH STATUS KE SELESAI (Hanya muncul jika status Pending) -->
                            <?php if($row['status'] == 'Pending') { ?>
                                <a href="../php/update_status.php?id=<?php echo $row['id']; ?>&status=Selesai" 
                                   class="btn-action btn-selesai" 
                                   title="Tandai Selesai/Lunas"
                                   onclick="return confirm('Apakah pelanggan ini sudah membayar/selesai?')">
                                    <i class="fas fa-check"></i>
                                </a>
                            <?php } ?>

                            <!-- 3. Tombol Hapus (Optional) -->
                            <!-- Buat file hapus.php jika ingin fitur ini bekerja -->
                            <a href="#" class="btn-action btn-hapus" title="Hapus"><i class="fas fa-trash"></i></a>
                        </td>
                    </tr>
                    <?php } ?>
                </tbody>
            </table>
        </div>
    </div>

</body>
</html>