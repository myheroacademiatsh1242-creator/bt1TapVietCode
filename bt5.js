const readline = require("readline")

let parent = []

function findRoot(x) {
    if (parent[x] === x) {
        return x
    }
    parent[x] = findRoot(parent[x])
    return parent[x]
}

function solveMST(N, E, edges) {
    parent = []
    for (let i = 0; i <= N; i++) {
        parent[i] = i
    }

    edges.sort(function(a, b) {
        return a.w - b.w
    })

    let totalWeight = 0
    let edgesUsed = 0

    for (let i = 0; i < E; i++) {
        let u = edges[i].u
        let v = edges[i].v
        let w = edges[i].w

        let rootU = findRoot(u)
        let rootV = findRoot(v)

        if (rootU !== rootV) {
            parent[rootU] = rootV
            totalWeight += w
            edgesUsed += 1
        }

        if (edgesUsed === N - 1) {
            break
        }
    }

    if (edgesUsed === N - 1) {
        return totalWeight
    } else {
        return -1
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let lines = []

rl.on("line", function (inputLine) {
    if (inputLine.trim() !== "") {
        lines.push(inputLine.trim())
    }
})

rl.on("close", function () {
    if (lines.length === 0) return

    let firstLine = lines[0].split(/\s+/)
    let N = parseInt(firstLine[0])
    let E = parseInt(firstLine[1])

    let edges = []
    for (let i = 1; i <= E && i < lines.length; i++) {
        let parts = lines[i].split(/\s+/)
        edges.push({
            u: parseInt(parts[0]),
            v: parseInt(parts[1]),
            w: parseInt(parts[2])
        })
    }

    let result = solveMST(N, E, edges)
    console.log(result)
})



