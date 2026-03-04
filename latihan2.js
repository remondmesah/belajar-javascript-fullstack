// Latihan 2 > Logika (IF, &&, ||, !)

/*
let username = "admin";
let password = "1234";

let inputUserName = "admin";
let inputPassword = "4321";

if (inputUserName === username && inputPassword === password) {
  console.log("Login Berhasil");
} else {
  console.log("Username atau Password salah");
}
*/

/*
let totalBelanja = 80000;
let member = true;

let diskon = 0;

if (member && totalBelanja > 100000) {
  diskon = 0.2; // 20%
} else if (member) {
  diskon = 0.1; // 10%
} else {
  diskon = 0; // tidak dapat diskon
}

let totalBayar = totalBelanja - (totalBelanja * diskon);

console.log("Total belanja:", totalBelanja);
console.log("Diskon:", diskon * 100 + "%");
console.log("Total bayar:", totalBayar);
*/

/*
let member = true;

if (!member) {
  console.log("Bukan member");
} else {
  console.log("Member Aktif");
}
*/

/*
let member = false;
let totalBelanja = 3500000;

if(!member && totalBelanja > 350000) {
  console.log("Diskon untuk non-member");
}

console.log(member);
*/

/*
let member = true;
let totalBelanja = 500000;
let diskon = 0;

if (member || totalBelanja > 500000) {
  diskon = 0.15;
  console.log("Ada diskon");
} else {
  console.log("Tidak ada diskon");
}

console.log("Diskon:", diskon);
*/

let member = true;
let totalBelanja = 600000;
let diskon = 0;

if (member && totalBelanja > 500000) {
  diskon = 0.2;
}
console.log("Diskon:", diskon);


