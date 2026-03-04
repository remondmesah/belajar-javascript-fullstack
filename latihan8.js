// Latihan 8 > 



let users = [
  { name: "Charlie", score: 90},
  { name: "Anas", score: 90},
  { name: "Raymond", score: 100}
]

//users.sort((a, b) => b.name.localeCompare(a.name));

// Urutkan berdasarkan score (tertinggi ke terendah)
// Jika score sama, urutkan berdasarkan nama (A-Z)
users.sort((a,b) =>
  b.score - a.score || a.name.localeCompare(b.name)
);

// Ranking (score sama = rank sama)
let lastScore = null;
let lastRank = 0;

let ranking = users.map((user,index) => {
if (user.score === lastScore) {
  return {
    rank: lastRank,
    name: user.name,
    score: user.score
  };
}

let currentRank= index + 1;

lastScore = user.score;
lastRank = currentRank;

return {
  rank: currentRank,
  name: user.name,
  score: user.score
};
});

console.log(ranking);