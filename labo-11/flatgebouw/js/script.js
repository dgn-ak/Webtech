// js/script.js - oefening 3: het flatgebouw
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

// Aantal bewoners tonen & optellen
const knop = document.querySelector(".deur");
const plaatje = document.querySelector(".plaatje");
const ramen = document.querySelectorAll(".raam");

function ramenVullen() {
	let totaal = 0;

	ramen.forEach(raam => {
		const willekeurig = Math.floor(Math.random() * 5) + 1;

		raam.textContent = willekeurig;
		totaal += willekeurig;

		raam.classList.toggle("vol", willekeurig === 5);
	});

	plaatje.textContent = `Aantal bewoner: ${totaal}`;
}

knop.addEventListener("click", ramenVullen());