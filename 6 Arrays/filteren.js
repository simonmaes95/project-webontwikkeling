let numbers = [20, 5, 100];

console.log(numbers.find(greaterThan10));

function greaterThan10(n) {
    return n > 10;
}