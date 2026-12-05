console.clear();
const fs = require('fs');

let input;

function formatFile() {
    input = fs.readFileSync("input.txt", { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("[", "").replaceAll("]", "").split(" ");
}

function part1() {
    formatFile();
    let outcomes = [0];
    for (let button1 of input) {
        let button1Display = pressButton(0, button1);
        outcomes.push(button1Display);
        for (let button2 of input) {
            let button2Display = pressButton(button1Display, button2);
            outcomes.push(button2Display);
            for (let button3 of input) {
                let button3Display = pressButton(button2Display, button3);
                outcomes.push(button3Display);
            }
        }
    }
    let sum = 0;
    new Set(outcomes).forEach(x => sum += x);
    return sum;
}

function pressButton(display, button) {
    let newDisplay = display;
    if (button.startsWith("*")) {
        newDisplay *= parseInt(button.substring(1));
    } else if (button.startsWith("/")) {
        newDisplay = Math.floor(display / parseInt(button.substring(1)));
    } else if (button.includes("->")) {
        let [from, to] = button.split("->");
        newDisplay = parseInt(display.toString().replaceAll(from, to));
    } else if (button == "oct") {
        newDisplay = parseInt(display.toString(8));
    } else if (button == "bksp") {
        let stringified = display.toString();
        let trimmed = stringified.substring(0, stringified.length - 1);
        if (trimmed.length == 0) {
            trimmed = 0;
        }
        newDisplay = parseInt(trimmed);
    } else {
        newDisplay = parseInt(display.toString() + button);
    }
    if (newDisplay.toString().length > 4) {
        return display;
    }
    return newDisplay;
}

function part2() {
    formatFile();
    let outcomes = new Set([0]);
    while (true) {
        let addedAny = false;
        for (let button of input) {
            for (let display of outcomes) {
                let newDisplay = pressButton(display, button);
                if (outcomes.has(newDisplay)) {
                    continue;
                }
                outcomes.add(newDisplay);
                addedAny = true;
            }
        }
        if (addedAny == false) {
            break;
        }
    }
    let sum = 0;
    outcomes.forEach(x => sum += x);
    return sum;
}

console.log(part1(), part2());