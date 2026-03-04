// === Latihan 5 > Loop = Mengulang

// Contoh
/* let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic"];
for (let i = 0; i < daftarStartup.length; i++) {
  console.log(daftarStartup[i]);
*/
// Lenght artinya Jumlah isi array

// Challenge Mini, tambahkan nomor urut
/* Startup ke-1: Fintech
   Startup ke-2: Healthtech
   Startup ke-3: Edutech
   Startup ke-4: Logistic
   */

/* Menambahkan Nomor Urut
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic"];

for (let i = 0; i < daftarStartup.length; i++) {
  console.log("Startup ke-" + (i + 1) + ": " + daftarStartup[i]);
}
*/

/* Memfilter text berdasarkan kandungan text didalamnya. contoh disini yang ada terkandung kata "tech"
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "AI Platform"];

for(let i = 0; i < daftarStartup.length; i++){
  if (daftarStartup[i].includes("tech")) {
    console.log(daftarStartup[i]);
  }
}
*/

/*
// Kondisi dibawah ini jika ingin filter kata "tech" bahkan pada data yang baru ditambahkan pada list
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "AI Platform"];
daftarStartup.push("Biotech"); //data yg baru ditambahkan

for(let i = 0; i < daftarStartup.length; i++){
  if(daftarStartup[i].includes("tech")) {
    console.log(daftarStartup[i]);
  }
}
*/

/*
//Kondisi dibawah ini, push data yang terkandung tech pada array daftarStartup ke StartupTech
let startupTech = [];
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "AI Platform"];
/*

for(let i = 0; i < daftarStartup.length; i++){
  if(daftarStartup[i].includes("tech")) {
    startupTech.push(daftarStartup[i]);
  }
}
  console.log(startupTech);
*/

//Pakai Filter
/*
let daftarStartup = ["FIntech", "Healthtech", "Edutec", "Logistech", "AI Platform"];
let startupTech = daftarStartup.filter(function(item){
  return item.includes("tech");
});

console.log(startupTech);
*/


/* Kalau ini sensitif terhadap huruf besar kecilnya pada bagian "tech"
let DataTransfer = ["FIntech", "Healthtech", "Edutech", "Logistech", "AI Platform"];

Cara Pro seperti ini.
let startupTech = DataTransfer.filter((item) => item.includes("tech"));
console.log(startupTech);
*/


//ini untuk filter tanpa pengaruh huruf besar kecil
let DataTransfer = ["Fintech", "Healtech", "Edutech", "Logistech", "AI Platform"];
let startupTech = DataTransfer.filter(item => item.toLowerCase().includes("tech")
);
console.log(startupTech);


//ini untuk menambah karakter pada object yang ada dalam list 
let daftarStartup = ["Fintech", "Healthtech", "Edutech"];
let startupLabel = daftarStartup.map(item => item + "Startup");

console.log(startupLabel);





