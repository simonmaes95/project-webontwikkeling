function splitsInZinnen (tekst) {
    let zinnen = tekst.split('. ');
    zinnen = zinnen.map(z => z.trim());
    return zinnen;
}

splitsInZinnen("Dit is een test.   Er is een pluimveewedstrijd bezig in de sporthal. We krijgen dus geen LO.");