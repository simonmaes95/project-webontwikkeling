let array = [2, 5, 6, 10, 2];


console.log(uniekeArray);

function dubbelVerwijderen(array) {
    let uniekeArray = [];

    array.forEach(n => {
        //controleren of n al in uniekearray zit
        if (uniekeArray.indexOf(n) == -1) { 
            //n toevoegen aan uniekearray
            uniekeArray.push(n);    
        }
    });

    return uniekeArray;
}