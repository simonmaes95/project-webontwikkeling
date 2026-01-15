const prompt = require("prompt-sync")();

let number = Number(prompt("Geef 1, 2 of 3 in. "));

switch (number) {
    case 1: console.log("Eén");
    break;
    case 2: console.log("Twee");
    break;
    case 3: console.log("Drie");
    break;
    default: console.log("Geen correct getal ingegeven.");
}