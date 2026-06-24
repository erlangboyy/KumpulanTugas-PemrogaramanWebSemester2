function Simulasi() {
    let totalHutang = 1000000;
    let bayarCicilan = 5000;
    let bulan = 1;

    let laporan = "";

    do {
        totalHutang -= bayarCicilan;

        laporan += `Bulan ke-${bulan} : Sisa Hutang = Rp ${totalHutang}<br>`;

        bulan++;
    } while (totalHutang > 0);

    laporan += "<hr>";
    laporan += `<h3>Hutang Lunas dalam ${bulan - 1} bulan</h3>`;

    document.getElementById("simulasi").innerHTML = laporan;
}