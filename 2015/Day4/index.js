console.clear();
const fs = require('fs');
const crypto = require('crypto');

let input;

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n");
}

function part1() {
    formatFile();
    let val = 0;
    while (true) {
        val++;
        let hash = crypto.createHash('md5').update(input + val.toString()).digest('hex');
        if (hash.startsWith("00000")) {
            return val;
        }
    }
}

function part2() {
    formatFile();
    let val = 0;
    while (true) {
        val++;
        let hash = crypto.createHash('md5').update(input + val.toString()).digest('hex');
        if (hash.startsWith("000000")) {
            return val;
        }
    }
}

console.log(part1(), part2());