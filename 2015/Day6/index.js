console.clear();
const fs = require('fs');

let input;

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n");
}

function part1() {
    formatFile();
    let grid = [];
    for (let i = 0; i <= 999; i++) {
        grid.push([]);
        for (let j = 0; j <= 999; j++) {
            grid[i].push(0);
        }
    }
    for (let line of input) {
        let splitLine = line.split(" ");
        let x1, y1, x2, y2;
        let action;
        if (line.startsWith("turn on")) {
            [x1, y1] = splitLine[2].split(",").map(x => parseInt(x));
            [x2, y2] = splitLine[4].split(",").map(x => parseInt(x));
            action = (_) => 1;
        }
        else if (line.startsWith("toggle")) {
            [x1, y1] = splitLine[1].split(",").map(x => parseInt(x));
            [x2, y2] = splitLine[3].split(",").map(x => parseInt(x));
            action = (x) => !x;
        }
        else if (line.startsWith("turn off")) {
            [x1, y1] = splitLine[2].split(",").map(x => parseInt(x));
            [x2, y2] = splitLine[4].split(",").map(x => parseInt(x));
            action = (_) => 0;
        }
        let minX = Math.min(x1, x2);
        let minY = Math.min(y1, y2);
        let maxX = Math.max(x1, x2);
        let maxY = Math.max(y1, y2);
        for (let i = minX; i <= maxX; i++) {
            for (let j = minY; j <= maxY; j++) {
                grid[i][j] = action(grid[i][j]);
            }
        }
    }

    let numOn = 0;
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j] == 1)
                numOn++;
        }
    }
    return numOn;
}

function part2() {
    formatFile();
    let grid = [];
    for (let i = 0; i <= 999; i++) {
        grid.push([]);
        for (let j = 0; j <= 999; j++) {
            grid[i].push(0);
        }
    }
    for (let line of input) {
        let splitLine = line.split(" ");
        let x1, y1, x2, y2;
        let action;
        if (line.startsWith("turn on")) {
            [x1, y1] = splitLine[2].split(",").map(x => parseInt(x));
            [x2, y2] = splitLine[4].split(",").map(x => parseInt(x));
            action = (x) => x+1;
        }
        else if (line.startsWith("toggle")) {
            [x1, y1] = splitLine[1].split(",").map(x => parseInt(x));
            [x2, y2] = splitLine[3].split(",").map(x => parseInt(x));
            action = (x) => x+2;
        }
        else if (line.startsWith("turn off")) {
            [x1, y1] = splitLine[2].split(",").map(x => parseInt(x));
            [x2, y2] = splitLine[4].split(",").map(x => parseInt(x));
            action = (x) => Math.max(x-1, 0);
        }
        let minX = Math.min(x1, x2);
        let minY = Math.min(y1, y2);
        let maxX = Math.max(x1, x2);
        let maxY = Math.max(y1, y2);
        for (let i = minX; i <= maxX; i++) {
            for (let j = minY; j <= maxY; j++) {
                grid[i][j] = action(grid[i][j]);
            }
        }
    }

    let brightness = 0;
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            brightness += grid[i][j];
        }
    }
    return brightness;
}

console.log(part1(), part2());