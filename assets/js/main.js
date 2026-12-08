//main.js

const input = document.getElementById("wordInput");
const button = document.querySelector(".enter-btn");
const grid = document.querySelector(".grid-container");
const words = document.querySelectorAll(".hover-target");

const typeSound = new Audio("./assets/audio/single-key-type.wav");
const bubbleSound = new Audio("./assets/audio/bubble.mp3");

//wordInput typing
function typing() {
	input.value = input.value.replaceAll(" ", "");
	typeSound.currentTime = 0;
	typeSound.play();
}

//change words in the box
function fitColumns() {
	grid.style.gridTemplateColumns = "repeat(auto-fill, " + words[0].offsetWidth + "px)";
}

function changeWords() {
	let newWord = input.value;

	if (newWord === "") {
		newWord = "WEIRD";
	}

	for (const word of words) {
		word.textContent = newWord;
	}

	fitColumns();
	console.log("New word:", newWord);
}

function pressKey(event) {
	if (event.key === "Enter") {
		changeWords();
	}
}

//word wave animation
function moveMouse(event) {
	for (const word of words) {
		const width = word.offsetWidth;
		const sideways = Math.abs(event.pageX - (word.offsetLeft + width / 2));
		const upDown = Math.abs(event.pageY - (word.offsetTop + 5));

		let look = "normal";
		if (upDown < width * 1.5) {
			if (sideways < width * 1.5) {
				look = "near";
			}
		}

		if (sideways < width / 2) {
			if (upDown < 100) {
				look = "near";
			}
			if (upDown < 20) {
				look = "center";
			}
		}

		if (look === "center") {
			if (word.classList.contains("center") === false) {
				bubbleSound.cloneNode().play();
				console.log("Hovering a word");
			}
			word.classList.add("center");
		} else {
			word.classList.remove("center");
		}

		if (look === "near") {
			word.classList.add("near");
		} else {
			word.classList.remove("near");
		}
	}
}

//run the effects
input.addEventListener("input", typing);
input.addEventListener("keydown", pressKey);
button.addEventListener("click", changeWords);
document.addEventListener("mousemove", moveMouse);
document.fonts.ready.then(fitColumns);
