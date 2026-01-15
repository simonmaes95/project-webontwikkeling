const prompt = require("prompt-sync")();

let lines = prompt("How many lines: ");
let line = "";

for (let i = 0; i <= lines; i++) {
    line += "#";
    console.log(line);
}