let persoon = {
    voornaam: "John",
    naam: "Pork",
    volledigeNaam: function() {
        return this.voornaam + " " + this.naam;
    }
};

console.log(persoon.volledigeNaam());