// Latihan 3 > Function

/*
function hitungDiskon(member, totalBelanja) {
  let diskon = 0;

  if (member) {
    diskon = 0.1;
  } else if (!member && totalBelanja > 500000) {
    diskon = 0.2;
  } else {
    diskon = 0;
  }

  return diskon;
}

// Pemanggilan function
console.log(hitungDiskon(true, 500000)); // member
console.log(hitungDiskon(false, 600000)); // non member tapi belanja besar
console.log(hitungDiskon(false, 300000)); // non member biasa
*/

/*
function hitunganOngkir(member, jarak) {
  let ongkir = 0;

  if (jarak <= 1) {
    ongkir = 0;
  } else if (jarak <= 3) {
    ongkir = 5000;
  } else {
    ongkir = 10000;
  }

  if (member) {
    ongkir = ongkir - 10000;
  }

  return ongkir;
}

console.log(hitunganOngkir(true, 1));
console.log(hitunganOngkir(false, 5));
console.log(hitunganOngkir(true, 4));
*/

/*
function hitunganOngkir(member, jarak) {
  if (jarak > 10) {
    return "Tidak bisa ongkir";
  }

  let ongkir = 0;

  if (jarak <= 1) {
    ongkir = 0;
  } else if (jarak <= 3) {
    ongkir = 5000;
  } else {
    ongkir = 10000;
  }

  if (member && ongkir > 0) {
    ongkir = ongkir - 2000;
  }

  return ongkir;
}

console.log(hitunganOngkir(true, 1)); // 0
console.log(hitunganOngkir(false, 2)); // 5000
console.log(hitunganOngkir(true, 2)); // 3000
console.log(hitunganOngkir(true, 5)); // 8000
console.log(hitunganOngkir(false, 11)); // Tidak bisa order
*/




function hitunganOngkir(member, jarak) {
  // ❌ Tidak bisa order
  if (jarak > 10) {
    return "Tidak bisa order";
  }

  // ⭐ Priority Member
  if (member && jarak <= 1) {
    return "Free Delivery Member Priority";
  }

  let ongkir = 0;

  if (jarak <= 1) {
    ongkir = 0;
  } else if (jarak <= 5) {
    ongkir = 5000;
  } else {
    ongkir = 11000;
  }

  if (member && ongkir > 0) {
    ongkir = ongkir - 2000;
  }

  return ongkir;
}

console.log(hitunganOngkir(true, 1)); // 0
console.log(hitunganOngkir(false, 2)); // 5000
console.log(hitunganOngkir(true, 2)); // 3000
console.log(hitunganOngkir(true, 5)); // 8000
console.log(hitunganOngkir(false, 11)); // Tidak bisa order

