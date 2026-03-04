
// Latihan 7 > Masuk logika FILTER & MAP

/*
let daftarStartup = ["FIntech", "Healthtec", "Edutech", "Logistic", "Agitech"];

// 1. Ambil startup tech
let techStartup = daftarStartup.filter(item =>
  item.toLowerCase().includes("tech"),
);

// 2. Tambahkan status
let investorView = techStartup.map(item => {
  if (item === "Fintech" || item === "Healtech") {
    return "Startup : " + item + " - Gold";
  } else {
    return "Startup : " + item + " - Silver";
  }
});

console.log(investorView);
*/

/* Penjelasan code diatas 
Dari daftar startup yang dimasukkan, kita filter berdasarkan kata "tech".
Setelah itu, setiap startup yang lolos akan diberi status menggunakan map.
Fintech dan Healthtech masuk kategori Gold melalui kondisi IF,
sedangkan sisanya masuk kategori Silver melalui ELSE.
*/




// ==========================
// Kali ini filter Status berdasarkan panjang karakter
/*
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "Agritech"];

let techStartup = daftarStartup.filter(item =>
  item.toLowerCase().includes("tech"),
);

let investorView = techStartup.map(item => {
  if (item.length <= 8) {
    return "Startup : " + item + " - Gold";
  } else {
    return "Startup : " + item + " - Silver";
  }
});

console.log(investorView);
*/


// ==============
// Kali ini kita menambahkan satu Status lagi yaitu status bronze
/*
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "Agritech"];

let techStartup = daftarStartup.filter(item => item.toLowerCase().includes("tech"))

let investorView = techStartup.map(item => {
  
  if (item.length <= 7) {
    return "Startup : " + item + " - Gold";
  } else if(item.length <= 9) { 
    return "Startup : " + item + " - Silver";
  } else {
    return "Startup : " + item + " - Bronze";
  }
  });

  console.log(investorView);
*/

/* Output nya 
[
  'Startup : Fintech - Gold',
  'Startup : Healthtech - Bronze',
  'Startup : Edutech - Gold',
  'Startup : Agritech - Silver'
]
  */


/* Berikutnya dibawah ini adalah proses filter data berdasarkan status dan juga score nya

let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "Agritech"];

let techStartup = daftarStartup.filter(item => item.toLowerCase().includes("tech"));

let investorView = techStartup.map(item => {
  
  let status = "";
  let score = 0;

  if (item.length <= 7) {
  status = "Gold";
  score = 90; 
} else if (item.length <= 9) {
  status = "Silver";
  score = 75;
} else {
  status = "Bronze";
  score = "60";
}

return {
  nama : item,
  status : status,
  score : score
};

});

console.log(investorView);
*/



// Berikut ini menambah kan Shorting Berdasarkan Score yang didapat
let daftarStartup = ["Fintech", "Healthtech", "Edutech", "Logistic", "Agritech"];

let techStartup = daftarStartup.filter(item => item.toLowerCase().includes("tech")
);

let investorView = techStartup.map(item => {

  let status = "";
  let score = 0;

  if(item.length <= 7) {
    status = "Gold";
    score = 90;
  } else if (item.length <= 8) {
    status = "Silver";
    score = 75;
  } else {
    status = "Bronze";
    score = 60;
  }

  return {
    nama : item,
    status : status, 
    score : score,
  };
});

// Shorting
investorView.sort((a, b) => b.score - a.score); // jika b - a, berarti dari besar > kecil, jika a - b, dari kecil ke besar

console.log(investorView);

// Ambil TOP 2 tambahkan Slice
let topStartup = investorView.slice(0, 2);
console.log(topStartup);

//Kalau ambil score rata-rata pakai .reduce
let totalScore = investorView.reduce((total, item) => {
  return total + item.score;
}, 0);
let averageScore = totalScore / investorView.length;

console.log("Rata-rata Score: ", averageScore);


//Market Health Check, kondisi market berdasarkan average score diatas
let marketStatus = "";

if (averageScore >= 80) {
  marketStatus ="Healthy Market";
} else if (averageScore >= 70) {
  marketStatus = "Stable Market";
} else {
  marketStatus = "Rsisky Market";
}

console.log("MarketStatus :", marketStatus);


//Investment Recommendation Engine berdasarkan average dan top score
let  Recommendation = "";
let topScore = topStartup[0].score;

if (averageScore >= 80 && topScore >= 90) {
  recommendation = "STRONG INVEST";
} else if (averageScore >= 70 && topScore >= 75) {
  recommendation = "CONSIDE INVEST";
} else {
  recommendation = "HOLD";
}

console.log("Investmen Decision: ", recommendation);
