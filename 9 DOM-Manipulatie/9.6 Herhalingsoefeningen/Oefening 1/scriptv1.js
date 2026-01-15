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

updateNames();