let getallen = [2, 6, 78, 2, 8];
let nieuweGetallen = [];

for (let i = 0; i < getallen.length; i++) {
    if (nieuweGetallen.indexOf(getallen[i]) === -1) {
        nieuweGetallen.push(getallen[i]);
    }
}

console.log(nieuweGetallen);