// js/script.js - oefening 4: de leeslijst
// Lees de opgave. index.html en css/stijl.css wijzig je niet.
// Twee arrays die bij elkaar horen via de index: titels[0] heeft paginas[0] bladzijden.

const titels = ["Het verdriet van België", "De helaasheid der dingen", "Wil", "Het smelt", "Oorlog en terpentijn", "De engelenmaker"];
const paginas = [744, 208, 336, 480, 336, 432];

// Boekenlijst
const boeken = document.querySelector(".boeken");
const stand = document.querySelector(".stand");

for (let i = 0; i < titels.length; i++) {
	const li = document.createElement("li");
	const knop = document.createElement("button");
	const span = document.createElement("span");

	li.dataset.index = i;

	knop.addEventListener("click", () => {
		li.classList.toggle("gelezen");
		toonStand();
	})

	knop.textContent = titels[i];
	span.textContent = `${paginas[i]} blz.`;

	if (paginas[i] > 400) {
		li.classList.add("dik");
	}

	li.append(knop);
	li.append(span);
	boeken.append(li);
}

function toonStand() {
	const gelezen = document.querySelectorAll(".gelezen");

	let totaalPaginas = 0;

	gelezen.forEach(boek => {
		totaalPaginas += paginas[boek.dataset.index];
	});

	stand.textContent =
		`${gelezen.length} van de ${titels.length} gelezen, samen ${totaalPaginas} bladzijden`;
}

toonStand();
