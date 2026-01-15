function generateRandom (min, max) {
    let interval = max - min;
    let rand = interval * Math.random() + min;
    return Math.round(rand);
}

console.log(generateRandom(5, 10));