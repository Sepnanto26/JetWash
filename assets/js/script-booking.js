document.addEventListener('DOMContentLoaded', function() {
    hitungTotal(); 
});

// 1. HITUNG TOTAL
function hitungTotal() {
    let ukuran = document.getElementById('ukuran_mobil').value;
    let hargaCuci = 0;
    let waktu = 0;

    if (document.getElementById('check_cuci') && document.getElementById('check_cuci').checked) {
        let radioCuci = document.querySelector('input[name="paket_cuci"]:checked');
        if (radioCuci) {
            let paketCuci = radioCuci.value;
            if(paketCuci === 'regular') {
                hargaCuci = (ukuran === 's') ? 35000 : (ukuran === 'm') ? 45000 : 55000;
            } else { 
                hargaCuci = (ukuran === 's') ? 50000 : (ukuran === 'm') ? 60000 : 75000;
            }
            waktu += 45; 
        }
    }

    let hargaInterior = 0;
    if(document.getElementById('check_interior') && document.getElementById('check_interior').checked) {
        let paketInterior = document.getElementById('paket_interior').value;
        if(paketInterior === 'bronze') hargaInterior = 250000;
        else if(paketInterior === 'silver') hargaInterior = 450000;
        else hargaInterior = 750000;
        waktu += 120;
    }

    let hargaPoles = 0;
    if(document.getElementById('check_poles') && document.getElementById('check_poles').checked) {
        let paketPoles = document.getElementById('paket_poles').value;
        if(paketPoles === 'bronze') hargaPoles = 200000;
        else if(paketPoles === 'silver') hargaPoles = 500000;
        else hargaPoles = 1500000;
        waktu += 180;
    }

    let total = hargaCuci + hargaInterior + hargaPoles;
    let jamText = (waktu < 60) ? waktu + " Menit" : (waktu/60).toFixed(1) + " Jam";

    let hargaEl = document.getElementById('total_harga');
    let waktuEl = document.getElementById('estimasi_waktu');
    
    if(hargaEl) hargaEl.innerText = "Rp " + total.toLocaleString('id-ID');
    if(waktuEl) waktuEl.innerText = jamText;

    let hiddenInput = document.getElementById('total_harga_input');
    if(hiddenInput) hiddenInput.value = total;
}

// 2. TOGGLE
function toggleSection(id) {
    let element = document.getElementById(id);
    if(element) {
        if(element.classList.contains('hidden-section')) {
            element.classList.remove('hidden-section');
            element.classList.add('active-section');
        } else {
            element.classList.add('hidden-section');
            element.classList.remove('active-section');
        }
        hitungTotal(); 
    }
}

// 3. KIRIM PESANAN
function kirimPesanan(event) {
    event.preventDefault();

    let nama = document.getElementById('nama').value;
    let no_wa = document.getElementById('no_wa').value;
    let mobil = document.getElementById('mobil').value;
    let tanggal = document.getElementById('tanggal').value;
    let jam = document.getElementById('jam').value;
    let catatan = document.getElementById('catatan').value;

    if(!nama || !no_wa || !mobil || !tanggal || !jam) {
        alert("Harap lengkapi Nama, Nomor WA, Info Mobil, dan Waktu Kedatangan!");
        return;
    }

    let paketCuci = "-";
    if (document.getElementById('check_cuci').checked) {
        let radio = document.querySelector('input[name="paket_cuci"]:checked');
        if (radio) paketCuci = radio.value;
    }
    let paketInterior = document.getElementById('check_interior').checked ? document.getElementById('paket_interior').value : "-";
    let paketPoles = document.getElementById('check_poles').checked ? document.getElementById('paket_poles').value : "-";

    if (paketCuci === "-" && paketInterior === "-" && paketPoles === "-") {
        alert("Silakan pilih minimal satu layanan!");
        return;
    }

    let totalHargaText = document.getElementById('total_harga').innerText;
    let totalHarga = parseInt(totalHargaText.replace(/[^0-9]/g, ''));

    let formData = new FormData();
    formData.append('nama', nama);
    formData.append('no_hp', no_wa);
    formData.append('mobil', mobil);
    formData.append('tanggal', tanggal);
    formData.append('jam', jam);
    formData.append('catatan', catatan);
    formData.append('total_harga_input', totalHarga);
    
    if(paketCuci !== "-") formData.append('paket_cuci', paketCuci);
    if(paketInterior !== "-") formData.append('paket_interior', paketInterior);
    if(paketPoles !== "-") formData.append('paket_poles', paketPoles);

    let btn = document.querySelector('.btn-checkout');
    let textAsli = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menyimpan...';
    btn.disabled = true;

    // FETCH KE PHP
    fetch('../php/simpan_booking.php', { 
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        btn.innerHTML = textAsli;
        btn.disabled = false;

        // CEK RESPON DARI PHP
        if (data.trim() === "Berhasil") {
            // Jika SUKSES, baru buka WhatsApp
            lanjutKeWhatsApp(nama, mobil, totalHargaText, tanggal, jam, paketCuci, paketInterior, paketPoles, catatan);
        } else {
            // Jika GAGAL, Tampilkan Errornya di Layar
            alert("GAGAL MENYIMPAN KE DATABASE!\n\nPesan Error: " + data);
            console.error(data);
        }
    })
    .catch((error) => {
        btn.innerHTML = textAsli;
        btn.disabled = false;
        alert("Terjadi Kesalahan Koneksi: " + error);
    });
}

function lanjutKeWhatsApp(nama, mobil, harga, tgl, jam, cuci, interior, poles, catatan) {
    let nomorWA = "6287852749241"; 
    
    let layananStr = "";
    if(cuci !== "-") layananStr += `🚿 Cuci: ${cuci}%0A`;
    if(interior !== "-") layananStr += `🛋️ Interior: ${interior}%0A`;
    if(poles !== "-") layananStr += `✨ Poles: ${poles}%0A`;

    let pesan = `Halo JetWash Express, saya booking via Website:%0A%0A` +
                `👤 *Nama:* ${nama}%0A` +
                `🚗 *Mobil:* ${mobil}%0A` +
                `📅 *Tgl:* ${tgl}%0A` +
                `⏰ *Jam:* ${jam}%0A%0A` +
                `🛠 *Layanan Dipilih:*%0A` +
                layananStr +
                `%0A💰 *Total Estimasi:* ${harga}%0A` +
                `📝 *Catatan:* ${catatan}%0A%0A` +
                `Mohon konfirmasinya. Terima kasih.`;
                
    window.location.href = `https://wa.me/${nomorWA}?text=${pesan}`;
}