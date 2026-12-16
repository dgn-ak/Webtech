// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
console.log("Hallo, ik ben Alperen Kahraman Dogan en ik woon in Merksem.")

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
let urenInEenDag = 24;
let dagenInEenJaar = 365;
let urenInEenJaar;

urenInEenJaar = urenInEenDag * dagenInEenJaar;

console.log(`In een jaar zijn er ${urenInEenJaar} uren`);

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
let minutenInEenDag = 1440;
let minutenInEenDecennium;

minutenInEenDecennium = (minutenInEenDag * dagenInEenJaar) * 10;

console.log(`In een decennium zijn er ${minutenInEenDecennium} minuten.`);

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
let secondenInEenDag = 86400;
let leeftijd = 20;
let secondenOud;

secondenOud = (secondenInEenDag * dagenInEenJaar) * leeftijd;

console.log(`Ik ben ongeveer ${secondenOud} seconden oud.`)

// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
let aantalSecOud = 912000000;
let jarenOud;

jarenOud = (aantalSecOud / secondenInEenDag) / dagenInEenJaar;

console.log(`Wie 912000000 seconden oud is, is ${jarenOud} jaar.`)

// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
let basisInCm = 2;
let hoogteInCm = 3;
let oppervlakte;
let omtrek;

oppervlakte = basisInCm * hoogteInCm;
omtrek = (2 * basisInCm) + (2 * hoogteInCm);

console.log(`De oppervlakte is ${oppervlakte} cm².`);
console.log(`De omtrek is ${omtrek} cm.`)

// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro
let koffie = 3.2;
let aantal = 3;
let totaal;

totaal = koffie * aantal;

console.log(totaal)
console.log(`Totaal: ${totaal.toFixed(2)} euro`)

// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.
console.log(`Aantal tekens: ${zin.length}`)
console.log(`Enkel stuk: ${zin.slice(18, 31)}`);
console.log(`Famous vervangen door know: ${zin.replace("famous", "know")}`);
console.log(`Hoofdletter: ${zin.toUpperCase()}`);
console.log(`Woord dance: ${zin.includes("dance")}`);
