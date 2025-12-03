// Object Literal
let mahasiswa = {
    nama: "Cimron",
    nim: "0110125113",
    jurusan: "Sistem Informasi",
    tampilkanData() {
        console.log(this.nama, this.nim, this.jurusan);
    }
};
mahasiswa.tampilkanData();

// new Object()
let mobil = new Object();
mobil.brand = "Toyota";
mobil.tahun = 2020;
mobil.warna = "Hitam";

// Modifikasi Object
mobil.warna = "Merah";
mobil.mesin = "1500cc";

