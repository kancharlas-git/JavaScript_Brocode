function rollDice() {
  const numOfDice = document.getElementById("numOfDice").value;
  const diceResult = document.getElementById("diceResult");
  const diceImages = document.getElementById("diceImages");
  const values = [];
  const images = [];
  let max = 6;
  let min = 1;

  for (let i = 0; i < numOfDice; i++) {
    const value = Math.floor(Math.random() * (max - min + 1)) + min;
    values.push(value);
    images.push(`<img src="dice_images/${value}.png" alt="Dice ${value}">`);
  }

  console.log(images);

  diceResult.textContent = values.join(", ");
  diceImages.innerHTML = images.join("");
}
