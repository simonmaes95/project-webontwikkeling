function vindNaamMetLengte(arr, n) {
    return arr.find((name) => {
        return name.length == n;
    })
}

let names = ["test", "tester", "testerst"];
console.log(vindNaamMetLengte(names, 6));