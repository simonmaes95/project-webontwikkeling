let auto = {
    merk: "Toyota",
    model: "Auris",
    bouwjaar: "2016",
    kilometerstand: 120000,
}

updateKilometerstand(auto, 500);
toonAutoInfo(auto);

function updateKilometerstand(obj, nieuweStand) {
    obj.kilometerstand += nieuweStand;
}

function toonAutoInfo (obj) {
    console.log(`Merk: ${obj.merk}, model: ${obj.model}, km: ${obj.kilometerstand}`);
}