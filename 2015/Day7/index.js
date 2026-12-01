console.clear();
const { sign } = require('crypto');
const fs = require('fs');

let input;

function formatFile(name) {
    input = fs.readFileSync(name, { encoding: 'utf8', flag: 'r' });
    input = input.replaceAll("\r","").split("\n");
}

let memo = {};
function getMemoed(key, fallback) {
    let memoed = memo[key];
    if (memoed != undefined) {
        return memoed;
    }
    memo[key] = fallback();
    return memo[key];
}

function part1(name) {
    memo = {};
    formatFile(name);
    let signals = {};
    let processed = {};
    for (let line of input) {
        let [operation, output] = line.split(" -> ");
        if (line.includes("AND")) {
            let [first, second] = operation.split(" AND ").map(x => () => Number.isNaN(parseInt(x)) ? signals[x]() : parseInt(x));
            signals[output] = () => getMemoed(output, () => first() & second());
        }
        else if (line.includes("OR")) {
            let [first, second] = operation.split(" OR ").map(x => () => Number.isNaN(parseInt(x)) ? signals[x]() : parseInt(x));
            signals[output] = () => getMemoed(output, () => first() | second());    
        }
        else if (line.includes("LSHIFT")) {
            let [val, amt] = operation.split(" LSHIFT ");
            signals[output] = () => getMemoed(output, () => signals[val]() << amt);
        }
        else if (line.includes("RSHIFT")) {
            let [val, amt] = operation.split(" RSHIFT ");
            signals[output] = () => getMemoed(output, () => signals[val]() >> amt);
        }
        else if (line.includes("NOT")) {
            let [_, val] = operation.split("NOT ");
            signals[output] = () => getMemoed(output, () => ~signals[val]() & 0xFFFF);
        }
        else {
            signals[output] = () => getMemoed(output, () => Number.isNaN(parseInt(operation)) ? signals[operation]() : parseInt(operation));
        }
    }
    return signals["a"]();
}

console.log(part1("input.txt"), part1("input2.txt"));