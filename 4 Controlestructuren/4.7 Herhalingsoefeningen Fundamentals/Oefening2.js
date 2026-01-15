const prompt = require("prompt-sync")();

let ondergrens = prompt("Ondergrens: ");
let bovengrens = prompt("Bovengrens: ");
let som = 0;

for (let i = ondergrens; i <= bovengrens; i++) {
    if (i % 3 == 0) {
        som += i;
    }
}
console.log(som);