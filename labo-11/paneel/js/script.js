// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

// Header vandaag
const paneelKnop = document.querySelector(".paneelknop");
const paneel = document.querySelector(".paneel");

function sluitPaneel() {
	paneel.classList.remove("open");
	paneelKnop.setAttribute("aria-expanded", "false");
	paneelKnop.textContent = "Vandaag";
}

function openPaneel() {
	paneel.classList.add("open");
	paneelKnop.setAttribute("aria-expanded", "true");
	paneelKnop.textContent = "Sluiten";
}

paneelKnop.addEventListener("click", () => {
	if (paneel.classList.contains("open")) {
		sluitPaneel();
	} else {
		openPaneel();
	}
});

document.addEventListener("keydown", (e) => {
	if (e.key === "escape") {
		sluitPaneel();
	}
});

// Button koffie bestellen
const knop = document.querySelector(".bestel");
const stand = document.querySelector(".teller");
let aantal = 0;

function telBij() {
	aantal++;
	stand.textContent = `${aantal} koffies besteld`;

	if (aantal >= 5) {
		stand.classList.add("druk");
	} else {
		stand.classList.remove("druk");
	}

}

knop.addEventListener("click", telBij);
