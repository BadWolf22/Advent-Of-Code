console.clear();
const fs = require('fs');

let input;

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n");
}

function part1() {
    formatFile();
    let squareCount = 0;
    for (let l = 0; l < input.length - 1; l++) {
        for (let c = 0; c < input[l].length - 1; c++) {

            let symbol = input[l][c];
            if (symbol != '#') {
                continue;
            }
            
            for (let c2 = c+1; c2 < input[l].length; c2++) {
                let secondSymbol = input[l][c2];
                if (secondSymbol != '#') {
                    continue;
                }

                let sideLength = c2 - c;
                let bottomLine = input[l+sideLength];
                if (bottomLine == undefined) {
                    // NOTE: This is technically a waste of time since I could bypass the end of lines based on how close we are to the bottom.
                    continue;
                }
                
                if (bottomLine[c] == '#' && bottomLine[c2] == '#') {
                    squareCount++;
                }
            }
        }
    }
    return squareCount;
}

function part2() {
    formatFile();
    let squareCount = 0;
    for (let l = 0; l < input.length - 1; l++) {
        for (let c = 0; c < input[l].length - 1; c++) {

            let symbol = input[l][c];
            if (symbol != '#') {
                continue;
            }
            
            for (let c2 = c+1; c2 < input[l].length; c2++) {
                for (let l2 = l; l2 < input.length; l2++) {
                    let secondSymbol = input[l2][c2];
                    if (secondSymbol != '#') {
                        continue;
                    }
    
                    let sideLengthX = c2 - c;
                    let sideLengthY = l2 - l;

                    let thirdSymbol = input[l+sideLengthX] != undefined
                        && input[l+sideLengthX][c-sideLengthY] != undefined
                        && input[l+sideLengthX][c-sideLengthY];
                    if (thirdSymbol != '#') {
                        continue;
                    }

                    let fourthSymbol = input[l2+sideLengthX] != undefined
                        && input[l2+sideLengthX][c2-sideLengthY] != undefined
                        && input[l2+sideLengthX][c2-sideLengthY];
                    if (fourthSymbol != '#') {
                        continue;
                    }

                    squareCount++;
                }
            }
        }
    }
    return squareCount;
}

console.log(part1(), part2());