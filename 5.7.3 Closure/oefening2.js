let woorden = ["woord0", "woord1", "woord2", "woord3"];
let number = 0;

woorden.forEach(function(a) {
    number++;
    console.log(a);
});

woorden.forEach(woord => {
    console.log(woord);
});