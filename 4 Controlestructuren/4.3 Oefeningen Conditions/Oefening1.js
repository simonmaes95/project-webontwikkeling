const prompt = require("prompt-sync")();

let temperatuur = prompt("Geef de temperatuur in: ");

if (temperatuur > 20) {
    console.log("Het is warm.");
} else {
    console.log("Het is koud.");
}