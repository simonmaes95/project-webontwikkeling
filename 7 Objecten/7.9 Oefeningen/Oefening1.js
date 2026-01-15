function haalSubzin(tekst, woord) {
    let index1 = tekst.indexOf(woord);
    if (index1 == -1) {
        return "";
    } else {
        let subzin = tekst.slice(index1);
        let index2 = subzin.indexOf(".");
        subzin = subzin.slice(0, index2 + 1);
    
        return subzin;
    }
}

function haalSubzin2(tekst, woord) {
    let zinnen = tekst.split(".");
    console.log(zinnen);
    let subzin;

    zinnen.forEach(z => {
        let index = z.indexOf(woord);

        if (index == 0) {
            subzin = z;
        }
    });

    return subzin;
}

console.log(haalSubzin2("hallo. Hallo. Test.", "hallo"));