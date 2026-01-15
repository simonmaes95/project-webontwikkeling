let persoon = {
    naam: "test",
    leeftijd: 30,
    adres: {
        straat: "teststraat 420",
        stad: "teststad",
        postcode: 42069
    },
    introduceer: function() {
        console.log(`Hoi, ik ben ${this.naam} en ik woon in ${this.adres.stad}.`);
    }
}

persoon.introduceer();