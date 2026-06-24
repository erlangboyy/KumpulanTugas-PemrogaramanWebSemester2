let tabunganAwal = 50000;
let tabunganPerBulan = 50000;
let bulan = 3;
const totalTabungan = tabunganAwal + (tabunganPerBulan * bulan);

alert(
`Abdul mempunyai tabungan sebesar : Rp.${tabunganAwal}
→Abdul rajin menabung sebesar : Rp.${tabunganPerBulan}/bulan,
→jadi setelah ${bulan} bulan Abdul memiliki tabungan sebesar : Rp.${totalTabungan}`
);

let nama = "Abdul";
let usia = 20;
let tinggiBadan = 170.5;
let beratBadan = 60;
let kampus = null;

if (kampus == null) {
    kampus = 'Belum Kuliah';
} else {
    kampus = 'Politekmi';
}

alert(
`saya punya teman yang bernama ${nama}
→usia ${nama} ${usia}th
→tinggi badan ${nama} adalah ${tinggiBadan}cm
→berat badan ${nama} ${beratBadan}kg
→${nama} sedang kuliah di ${kampus}`
);