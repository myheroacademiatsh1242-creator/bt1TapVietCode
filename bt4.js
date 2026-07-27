const readline = require("readline");

function solveKnapsack(N, K, weights, values) {
  let dp = [];
  for (let w = 0; w <= K; w++) {
    dp.push(0);
  }

  for (let i = 0; i < N; i++) {
    let currentWeight = weights[i];
    let currentValue = values[i];

    for (let w = K; w >= currentWeight; w--) {
      let skipCandy = dp[w];
      let takeCandy = dp[w - currentWeight] + currentValue;
      
      if (takeCandy > skipCandy) {
        dp[w] = takeCandy;
      }
    }
  }

  return dp[K];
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

  let firstLine = lines[0].split(" ");
  let N = parseInt(firstLine[0]);
  let K = parseInt(firstLine[1]);

  let weights = [];
  let values = [];

  for (let i = 1; i <= N; i++) {
    let candyData = lines[i].split(" ");
    let w = parseInt(candyData[0]);
    let v = parseInt(candyData[1]);
    
    weights.push(w);
    values.push(v);
  }

  let maxSweetness = solveKnapsack(N, K, weights, values);
  console.log(maxSweetness);
});