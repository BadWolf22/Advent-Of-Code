console.clear();
const fs = require('fs');

let input;

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n");
}

function part1() {
    formatFile();
    let numNice = 0;
    for (let line of input) {
        if (line.includes("ab") || line.includes("cd") || line.includes("pq") || line.includes("xy"))
            continue;
        let numVowels = 0;
        let lastLetter = undefined;
        let hasDouble = false;
        for (let letter of line) {
            if (['a', 'e', 'i', 'o', 'u'].includes(letter)) {
                numVowels++;
            }
            if (!hasDouble && letter == lastLetter)
                hasDouble = true;
            lastLetter = letter;
        }
        // console.log(line, numVowels, hasDouble);
        if (numVowels < 3 || !hasDouble)
            continue;
        numNice++;
    }
    return numNice;
}

function part2() {
    formatFile();
    let numNice = 0;
    for (let line of input) {
        let hasRepeat = false;
        let hasPalendrome = false;
        for (let i = 0; i < line.length - 3; i++) {
            let pattern = `${line[i]}${line[i+1]}`;
            let remaining = line.substring(i+2);
            if (remaining.includes(pattern)) {
                hasRepeat = true;
                break;
            }
        }
        for (let i = 0; i < line.length - 2; i++) {
            if (line[i] == line[i+2])
                hasPalendrome = true;
        }
        if (hasRepeat && hasPalendrome) {
            numNice++;
        }
        console.log(line, hasRepeat, hasPalendrome);
    }
    return numNice;
}

console.log(part1(), part2());