let names = ["Ava", "Liam", "Noah", "Emma", "Olivia", "Mason", "Sophia", "Lucas", 
    "Isabella", "Ethan", "Mia", "James", "Charlotte", "Benjamin", "Amelia", 
    "Henry", "Harper", "Alexander", "Evelyn", "Samuel"];

let main = document.querySelector('main');

function updateNames() {
    main.innerHTML = "";
    names.forEach(name => {
        let div = document.createElement('div');
        div.innerHTML = name;
        div.setAttribute('class', 'name');
        
        main.appendChild(div);
    });
}

function addName() {
    let input = document.querySelector('input');
    if (input.value != "") {
        names.push(input.value);
        updateNames();
        input.value = "";
    }
}

function removeName() {
    let input = document.querySelector('input');
    let index = names.indexOf(input.value);
    if (index > -1) {
        names.splice(index, 1);
    }
    updateNames();
    input.value = "";
}

updateNames();