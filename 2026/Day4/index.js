console.clear();
const fs = require('fs');

let input;

function formatFile1() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n");
    return input;
}
function formatFile2() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r\n","");
    return input;
}

function part1(funcInput) {
    let totalInstructions = 0;
    for (let line of funcInput) {
        let charCnt = new Set(line.split("").filter(c => c != '?')).size;
        let minInstructions = Math.max(charCnt, 1);
        while (true) {
            let split = line.split("").map((c, i, _) => {return {c,i}});
            let grouped = Object.groupBy(split, x => x.i % minInstructions);
            let flattened = Object.values(grouped).map(x => x.map(y => y.c).filter(c => c != '?'));
            let allSame = flattened.every(x => {
                let deduped = new Set(x);
                return deduped.size == 0 || deduped.size == 1;
            });
            if (allSame) {
                break;
            }
            minInstructions++;
        }
        totalInstructions += minInstructions;
    }
    return totalInstructions;
}

console.log(part1(formatFile1()), part1([formatFile2()]));