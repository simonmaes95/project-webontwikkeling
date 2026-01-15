function complexFilter(arr) {
    let filtered = arr.filter(greaterThan10AndEven);
    return filtered;
}

function greaterThan10AndEven(n) {
    return (n > 10 && n % 2 == 0);
}

let arr = [8, 9, 10, 11, 12, 13, 14];
console.log(complexFilter(arr));