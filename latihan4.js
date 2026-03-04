// Latihan 4 > Array

// === Fungsi push ini untuk menambahkan satu item pada list tersebut ===
/*
let daftarStartup = ["fintech", "Healtech", "Edutech"];
daftarStartup.push("Logistic Tech");

//console.log(daftarStartup); // ini untuk memanggil all data
console.log(daftarStartup[3]); // Ini untuk mengambil hanya item tertentu
*/

// === Fungsi pop ini untuk menghapus item belakang yang ditambahkan
// Kontek code dibawah ini adalah simulasi hapus dan tambahkan kembali item yg sudah dihapus (undo)
/*
let daftarStartup = ["Fintech", "Healtech", "Edutech"];
daftarStartup.push("Logistic Tech");

daftarStartup.pop();

console.log(daftarStartup);
*/

// === Fungsi splice adalah untuk menghapus item tertentu ===

/*
let daftarStartup = ["Fintech", " Healtech", " Edutech", "Logistic"];

// Konsep nya splice(indexMulai, jumlahYangDihapus)
// urutannya start index dari 0,1,2,3

daftarStartup.splice(1, 3); // mulai dari index 1, hapus 3 item dari situ
//daftarStartup.splice(1, 1); // Hapus 1 item di index 1 yaitu "Healtech"
//daftarStartup.splice(2); // Hapus semua item mulai dari index 2 sampai akhir
//daftarStartup.splice(2, 1);   // Hapus 1 item di index 2
//daftarStartup.splice(2, 2); // Hapus 2 item mulai dari index 2 (Edu + Logistic)

console.log(daftarStartup);
*/

//=== Challenge mini tambahkan AI Starup di posisi paling depan ===
/*
let daftarStartup = ["fintech", "Healtech", "Edutech"];
daftarStartup.splice(0, 0, "AI Startup");
console.log(daftarStartup);
*/

//=== Challenge mini Hint: .splice() bisa: ❌ hapus, ➕ tambah , 🔁 sekaligus replace. Ganti Healtech dengan Healthech ===
let daftarStartup = ["Fintech", "Healtech", "Edutech"];
daftarStartup.splice(1, 1, "Healthtech");

console.log(daftarStartup);
