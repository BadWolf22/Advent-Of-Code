console.clear();
const fs = require('fs');

let input;

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n").map(x => parseInt(x));
}

function part1() {
    formatFile();
    let counts = {};
    input.forEach(x => {
        counts[x] = (counts[x] ?? 0) + 1
    });

    let sorted = Object.keys(counts).map(k => [parseInt(k), counts[k]]).sort((a, b) => b[1] - a[1]);
    let mult = sorted[0][0] * sorted[1][0] * sorted[2][0];
    return mult;
}

function part2() {
    formatFile();
    let counts = {};
    input.forEach(x => {
        counts[x] = (counts[x] ?? 0) + 1
    });

    let sorted = Object.keys(counts).map(k => [parseInt(k), counts[k]]).sort((a, b) => a[1] - b[1]);
    let mult = sorted[0][0] * sorted[1][0] * sorted[2][0];
    return mult;
}

console.log(part1(), part2());