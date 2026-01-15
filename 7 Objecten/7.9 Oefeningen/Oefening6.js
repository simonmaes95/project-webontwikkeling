function cosinusregel (b, c, osh) {
    let aSquared = Math.pow(b, 2) + Math.pow(c, 2) - 2 * b * c * Math.cos(osh);
    let a = Math.sqrt(aSquared);
    return a;
}

