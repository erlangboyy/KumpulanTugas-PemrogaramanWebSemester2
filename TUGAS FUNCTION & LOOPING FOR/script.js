function cekNilai() {
    let nilai = parseInt(document.getElementById("nilaiInput").value);
    let hasilTeks = document.getElementById("hasil");
    let nilaiHuruf = "";

    if (isNaN(nilai)) {
        hasilTeks.innerText = "Silakan masukkan angka terlebih dahulu!";
        return;
    }

    if (nilai >= 0 && nilai <= 50) {
        nilaiHuruf = "D";
    } else if (nilai >= 51 && nilai <= 69) {
        nilaiHuruf = "C";
    } else if (nilai >= 70 && nilai <= 84) {
        nilaiHuruf = "B";
    } else if (nilai >= 85 && nilai <= 100) {
        nilaiHuruf = "A";
    } else {
        nilaiHuruf = "Tidak Valid (Harus 0 - 100)";
    }

    if (nilai < 0 || nilai > 100) {
        hasilTeks.innerText = "Nilai di luar jangkauan!";
    } else {
        hasilTeks.innerText = "Nilai Anda: " + nilai + " (Grade: " + nilaiHuruf + ")";
    }
}