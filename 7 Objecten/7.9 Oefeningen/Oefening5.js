function genereerWillekeurigGetal(min, max) {
    let interval = max - min;
    let rand = interval * Math.random();
    rand += min;
    return rand;
}

console.log(genereerWillekeurigGetal(5, 10)); 