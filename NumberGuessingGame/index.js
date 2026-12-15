const min = 1;
const max = 100;

const random = Math.floor(Math.random() * (max - min + 1)) + min;

console.log(random);

let running = true;
let guess;
let attempts = 0;

while (running) {
  guess = window.prompt(`Guess the number between ${min} and ${max}`);
  guess = Number(guess);

  if (isNaN(guess)) {
    window.alert("Please enter a valid number");
  } else if (guess > max || guess < min) {
    window.alert("Enter a number bwteen 1 and 100 only");
  } else {
    attempts++;

    if (guess > random) {
      window.alert("Too High");
    } else if (guess < random) {
      window.alert("Too Low");
    } else {
      running = false;
      console.log(
        `The number is ${guess} and you took ${attempts} to guess the correct number`,
      );
    }
  }
}
