function rollDice() {

    const diceCount = document.getElementById("diceCount").value;
    const result = document.getElementById("result");
    const images = document.getElementById("images");

    const val = [];
    const dieImages = [];

    for (let i = 0; i<diceCount; i++) {
        const die = Math.floor(Math.random() * 6) + 1;
        val.push(die);
        dieImages.push(`<img src="dice_images/${die}.png">`);
    }

    result.textContent = `You rolled: ${val.join(", ")}`;
    images.innerHTML = dieImages.join("")
}