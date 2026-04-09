
function rollDice() {
    const numOfDice = document.getElementById("numOfDice").value;
    const diceresult = document.getElementById("diceresult");
    const diceImage = document.getElementById("diceImage");

    const values = [];
    const images = [];

    for (let i = 0; i < numOfDice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="Image/${value}.png" alt="Dice ${value}">`);
    }

    diceresult.textContent = `Dice: ${values.join(', ')}`;
    diceImage.innerHTML = images.join('');
}