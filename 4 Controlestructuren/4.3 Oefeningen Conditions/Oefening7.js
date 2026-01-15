const prompt = require("prompt-sync")();

let maand = Number(prompt("Welke maand is het? "));

switch (maand) {
    case 12:
    case 1:
    case 2: console.log("Het is winter.");
    break;
    case 3:
    case 4:
    case 5: console.log("Het is lente.");
    break;
    case 6:
    case 7:
    case 8: console.log("Het is zomer.");
    break;
    case 9:
    case 10:
    case 11: console.log("Het is herfst.");
    break;
    default: console.log("Geef een geldige maand is.");
}