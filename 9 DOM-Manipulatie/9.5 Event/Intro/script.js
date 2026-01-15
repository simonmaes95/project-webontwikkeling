function changeText() {
    let button = document.querySelector('button');
    button.innerHTML = 'Stop clicking me!';
    button.style.backgroundColor = 'pink';
}

/* inhoud input toevoegen aan een div, die toevoegen aan body */
function addToBody() {
    let input = document.querySelector('input');
    let div = document.createElement('div');

    div.innerHTML = input.value;

    document.body.appendChild(div);
}

function removeDivs() {
    let divs = document.querySelectorAll('div');

    // divs.forEach();

    for (let d of divs) {
        d.parentNode.removeChild(d);
    }
}

let paragrafen = document. getElementsByTagName('p'); 
// Wijzig de tekstinhoud
paragrafen[0].textContent = 'Dit is de eerste paragraaf'; 
