function JalankanDoWhile() {
    let teksHasil = '';
    let i = 0;

    do {
        teksHasil += "Kiw <br>";
        i++;
    } while (i < 10);

    document.getElementById("tempatHasil").innerHTML = teksHasil;
}