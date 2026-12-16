// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];

// Rasters laten vullen
const knop = document.querySelector(".opnieuw");
const raster = document.querySelector(".raster");

function vakkenVullen() {
	raster.innerHTML = "";

	for (let i = 0; i < 300; i++) {
		const vak = document.createElement("p");

		const willekeurig = 
			kleuren[Math.floor(Math.random() * kleuren.length)];
		
		vak.classList.add(willekeurig);

		raster.appendChild(vak);
	}
}

vakkenVullen();

knop.addEventListener("click", vakkenVullen);
