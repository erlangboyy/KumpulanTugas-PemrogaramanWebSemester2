function mulaiHitungMundur() {
    let sisahari = 10;
    let teksHasil = "";
    while (sisahari > 0) {
        teksHasil += sisahari + " hari tersisa<br>";
        sisahari--;
    }

    teksHasil += "<hr>";
    teksHasil += "<h1>Hitung mundur selesai!</h1>";

    document.getElementById('timeline').innerHTML = teksHasil;
}