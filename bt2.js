const readline = require("readline");

function countPrizes(spins) {
  let hatDe = 0;
  let tao = 0;
  let keoMat = 0;
  let hopQua = 0;

  for (let i = 0; i < spins.length; i++) {
    let num = parseInt(spins[i]);

    if (num >= 1 && num <= 40) {
      hatDe = hatDe + 1;
    } else if (num >= 41 && num <= 70) {
      tao = tao + 1;
    } else if (num >= 71 && num <= 90) {
      keoMat = keoMat + 1;
    } else if (num >= 91 && num <= 100) {
      hopQua = hopQua + 1;
    }
  }

  console.log("Hat de: " + hatDe);
  console.log("Tao: " + tao);
  console.log("Keo mat: " + keoMat);
  console.log("Hop qua: " + hopQua);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let lines = [];

rl.on("line", function (line) {
  if (line.trim() !== "") {
    lines.push(line.trim());
  }
});

rl.on("close", function () {
  if (lines.length === 0) return;
  let spins = lines[1].split(" ");
  countPrizes(spins);
});