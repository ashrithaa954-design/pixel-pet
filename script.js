let petState = {
	hunger: 80,
	happiness: 80,
	energy: 80
};

const petEmoji = document.getElementById("pet");
const speech = document.getElementById("speech");
const message = document.getElementById("message");

function clamp(value) {
	return Math.max(0, Math.min(100, value));
}

function updateUI() {
	document.getElementById("hungerBar").style.width = petState.hunger + "%";
	document.getElementById("happyBar").style.width = petState.happiness + "%";
	document.getElementById("energyBar").style.width = petState.energy + "%";

	document.getElementById("hungerText").textContent = petState.hunger;
	document.getElementById("happyText").textContent = petState.happiness;
	document.getElementById("energyText").textContent = petState.energy;

	if (petState.hunger < 25) {
		speech.textContent = "I'm hungry! 🍎";
	} else if (petState.energy < 25) {
		speech.textContent = "I need a nap... 😴";
	} else if (petState.happiness < 25) {
		speech.textContent = "Let's play! 🥺";
	} else {
		speech.textContent = "I'm feeling great! 💕";
	}
}

function showMessage(text, emoji) {
	message.textContent = text;
	petEmoji.textContent = emoji;

	setTimeout(() => {
		petEmoji.textContent = "🐱";
	}, 700);
}

function feed() {
	petState.hunger = clamp(petState.hunger + 20);
	petState.happiness = clamp(petState.happiness + 3);
	showMessage("Yummy! My tummy is happy! 🍎", "😋");
	updateUI();
}

function play() {
	if (petState.energy < 15) {
		showMessage("Too tired to play. I need sleep! 😴", "😴");
		return;
	}

	petState.happiness = clamp(petState.happiness + 20);
	petState.energy = clamp(petState.energy - 15);
	petState.hunger = clamp(petState.hunger - 8);
	showMessage("That was fun! 🎾", "😸");
	updateUI();
}

function sleep() {
	petState.energy = clamp(petState.energy + 30);
	petState.hunger = clamp(petState.hunger - 5);
	showMessage("Zzz... I feel refreshed! ✨", "😴");
	updateUI();
}

function pet() {
	petState.happiness = clamp(petState.happiness + 12);
	showMessage("Purr... I love that! ❤️", "🥰");
	updateUI();
}

function resetPet() {
	petState = {
		hunger: 80,
		happiness: 80,
		energy: 80
	};

	showMessage("Fresh start! Let's have fun! 🐾", "🐱");
	updateUI();
}

// Pet needs slowly decrease every 10 seconds.
setInterval(() => {
	petState.hunger = clamp(petState.hunger - 2);
	petState.happiness = clamp(petState.happiness - 1);
	petState.energy = clamp(petState.energy - 1);
	updateUI();
}, 10000);

updateUI();
