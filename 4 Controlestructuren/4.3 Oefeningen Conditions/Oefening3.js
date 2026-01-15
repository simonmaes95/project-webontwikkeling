const prompt = require("prompt-sync")();

let score1 = prompt("Score 1: ");
let score2 = prompt("Score 2: ");

if (score1 > 50 && score2 > 50) {
    console.log("Beide scores zijn goed.");
} else if (score1 > 50 || score2 > 50) {
    console.log("Een score is goed.");
} else {
    console.log("Beide scores zijn slecht.");
}