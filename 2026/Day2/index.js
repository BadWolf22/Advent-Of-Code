console.clear();
const fs = require('fs');

let input;

let waypoints = "roygbv";

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
}

function part1(instructions) {
    formatFile();
    let dist = 0;
    for (let instruction of instructions) {
        while (true) {
            dist++;
            if (waypoints[dist % waypoints.length] == instruction) {
                break;
            }
        }
    }
    return dist;
}

function part2() {
    formatFile();
    let dist = 0;
    let instructions = Object.fromEntries(Object.entries(Object.groupBy(input.split(""), x => x)).map(x => [x[0], x[1].length]));
    let newProgram = "";
    for (let i = 0; i > -6; i--) {
        let color = waypoints.at(i);
        for (let j = 0; j < instructions[color]; j++) {
            newProgram += color;
        }
    }
    return part1(newProgram);
}

formatFile();
console.log(part1(input), part2());