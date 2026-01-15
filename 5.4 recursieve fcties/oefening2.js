function fibonacho(n) {
    //default 1
    if (n === 0) {
        return 0;
    } else if (n === 1) {
        return 1;
    } else {
        return fibonacho(n - 1) + fibonacho(n - 2);
    }
}

console.log(fibonacho(0));
console.log(fibonacho(1));
console.log(fibonacho(2));
console.log(fibonacho(3));
console.log(fibonacho(4));
console.log(fibonacho(5));