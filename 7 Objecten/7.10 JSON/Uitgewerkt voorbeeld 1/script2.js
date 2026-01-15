let autoJson = '{"model":"Auris","merk":"Toyota","bouwjaar":2016}';
let auto = JSON.parse(autoJson);

console.log(`Simon rijdt met een ${auto.merk} ${auto.model}.`);