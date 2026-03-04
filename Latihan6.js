//Latihan 6 > Map (menambahkan teks ke object dalam list)

/*
let daftarStartup = ["Fintech", "Healthtech", "Edutech"];
let startupLabel = daftarStartup.map(item => item.toUpperCase() + " Startup");

console.log(startupLabel);
*/

/*Output nya
["Fintech Startup", "Healthtech Startup", "Edutech Startup"]
*/

/*
| Method | Fungsi        |
| ------ | ------------- |
| push   | tambah data   |
| filter | memilih data  |
| map    | mengubah data |

*/

// ======================

/*
let daftarStartup = [
  "Fintech",
  "Healthtech",
  "Edutech",
  "Logistic",
  "Agritech"
];

// 1. Pilih startup tech
let techStartup = daftarStartup.filter(item =>
  item.toLowerCase().includes("tech")
);

// 2. Ubah jadi format investor
let investorView = techStartup.map(item =>
  "Startup: " + item + " (Ready for Funding)"
);

console.log(investorView);
*/

/* Outputnya
[
 "Startup: Fintech (Ready for Funding)",
 "Startup: Healthtech (Ready for Funding)",
 "Startup: Edutech (Ready for Funding)",
 "Startup: Agritech (Ready for Funding)"
]
 */

// =======================

let startup = ["Fintech", "Healthtech", "Edutech", "Logistic"];

// 1. Tambah data
startup.push("Biotech");

// 2. Pilih yang tech
let tech = startup.filter(item => item.toLowerCase().includes("tech"));

// 3. Ubah jadi label
let label = tech.map(item => item + " Startup");

console.log(label);


/* Output nya
[
  'Fintech Startup',
  'Healthtech Startup',
  'Edutech Startup',
  'Biotech Startup'
]
*/
