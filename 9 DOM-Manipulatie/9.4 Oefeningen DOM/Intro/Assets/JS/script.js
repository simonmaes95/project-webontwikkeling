let list = document.createElement('ul');
let listItem = document.createElement('li');
listItem.innerHTML = "Banaan";

list.appendChild(listItem);
document.body.appendChild(list);

// element verwijderen
let eersteParagraaf = document.querySelector('#eerste-par');
let vervangParagraaf = document.createElement('p');
vervangParagraaf.innerHTML = "Deze p vervangt de oude!";
eersteParagraaf.parentNode.replaceChild(vervangParagraaf, eersteParagraaf);

// stijl aanpassen
let header = document.querySelector('h1');
header.style.background = "#ddd";
header.style.textDecoration = "underline";

// attributen aanpassen
let link = document.querySelector('a');
link.setAttribute('href', 'https://www.carrefour.be');
link.setAttribute('class', 'klasse-naam');




/*
let nieuweParagraaf = document.createElement('p');
nieuweParagraaf.innerHTML = "Nieuwe paragraaf";

document.body.appendChild(nieuweParagraaf);
*/
/*
let paragraaf = document.querySelector('p');
paragraaf.innerHTML = "Nieuwe eerste paragraaf";
console.log(paragraaf);
*/