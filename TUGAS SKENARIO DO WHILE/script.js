function kirimBata() {

    let totalBata = 100000;
    let muatanTruk = 10000;
    let perjalanan = 1;

    let laporan = "";

    do {
        totalBata -= muatanTruk;

        laporan += `Perjalanan ke-${perjalanan} : Sisa bata = ${totalBata}<br>`;

        perjalanan++;

    } while (totalBata > 0);

    laporan += "<hr>";
    laporan += "<h3>Semua bata telah terkirim!</h3>";

    document.getElementById("hasil").innerHTML = laporan;
}