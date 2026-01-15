const prompt = require("prompt-sync")();

let leeftijd = Number(prompt("Geef je leeftijd in! "));

if (!Number.isNaN(leeftijd)) {
    console.log("Je hebt getal ingegeven");
}