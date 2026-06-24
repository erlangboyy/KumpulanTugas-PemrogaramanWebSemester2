function cekNama() {

    // Mengambil nilai dari input
    let nama = document.getElementById("inputNama").value.trim();
    let pesan = "";

    // Mengecek nama
    if (nama.toLowerCase() === "erlangboyy") {
        pesan = "✅ Benar, itu nama saya.";
        console.log("Benar, itu nama saya.");
    } else {
        pesan = "❌ Bukan, itu bukan nama saya.";
        console.log("Bukan, itu bukan nama saya.");
    }

    // Menampilkan hasil
    document.getElementById("hasil").innerText = pesan;
}