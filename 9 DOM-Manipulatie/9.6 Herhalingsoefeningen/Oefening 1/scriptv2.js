let names = ["Ava", "Liam", "Noah", "Emma", "Olivia", "Mason", "Sophia", "Lucas", 
    "Isabella", "Ethan", "Mia", "James", "Charlotte", "Benjamin", "Amelia", 
    "Henry", "Harper", "Alexander", "Evelyn", "Samuel"];

let main = document.querySelector('main');


function updateNames() {
    main.innerHTML = "";    // clear main
    names.forEach(name => {
        let div = document.createElement('div'); // create <div> element
        div.innerHTML = name; // add name of names to <div>
        div.setAttribute('class', 'name'); // add classname to div for layout
        
        main.appendChild(div); // add div to main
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

updateNames();