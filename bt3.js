const readline = require ("readline"); 

function solveBFS(M, N, grid) {
    let startR = -1; 
    let startC = -1; 

    for (let r = 0; r < M; r++) {
        for (let c = 0 ; c < N; c++) { 
            if (grid[r][c] === 'S') {
                startR = r; 
                startC = c; 
            } 
        } 
    } 

let visited = []; 
for (let r = 0; r < M; r++) {
    let row = []; 
    for (let c = 0 ; c < N; c++) { 
        row.push(0); 

    } 
    visited.push(row); 
} 

let queue = []; 
queue.push([ startR, startC, 0]);
visited[startR][startC] = 1; 

let head = 0;

const dRow = [-1, 0, 1, 0];
const dCol = [0, 1, 0, -1];

while (head < queue.length) { 
    let current = queue[head]; 
    head = head + 1; 

    let r = current[0];  
    let c = current[1]; 
    let steps = current[2];

    if (grid[r][c] === 'E') {
        return steps; 
    }

    for (let i = 0; i < 4; i++) { 
        let nextR = r + dRow[i]; 
        let nextC = c + dCol[i]; 

        if (nextR >= 0 && nextR < M && nextC >= 0 && nextC < N) {
            if (grid[nextR][nextC] !== '#' && visited[nextR][nextC] === 0) {
                visited[nextR][nextC] = 1; 
                queue.push([nextR, nextC, steps + 1]); 
            }
        } 
    }
}
return -1;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}); 

let lines = []; 

rl.on("line", function (line) { 
    if (line.trim()) lines.push(line.trim()); 
}); 

rl.on("close", function() { 
    if (lines.length === 0) return; 

    let firstLine =lines[0].split(" "); 
    let M = parseInt(firstLine[0]); 
    let N = parseInt(firstLine[1]); 

    let grid = []; 
    for (let i = 1; i <= M; i++) {
        grid.push(lines[i]);
    } 
    let result = solveBFS(M, N, grid); 
    console.log(result);
}); 

