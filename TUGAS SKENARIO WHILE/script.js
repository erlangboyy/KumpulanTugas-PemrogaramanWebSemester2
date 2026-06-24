function jualLaptop() {

    let stok = 7;
    let transaksi = 1;

    let laporan = "";

    while (stok > 0) {

        stok--;

        laporan += `Transaksi ke-${transaksi} : Sisa stok = ${stok}<br>`;

        transaksi++;
    }

    laporan += "<hr>";
    laporan += "<h3>Stok habis! Penjualan dihentikan.</h3>";

    document.getElementById("hasil").innerHTML = laporan;
}