/*  Spread operator=... allows an iterable like an array or string to be expanded to separate elements */

/* Rest Operator=...allows a function work with a variablenumber of arguments by bundling them into an array*/

function openFridge(...foods) {
  console.log(foods);
}

function openFridge1(...foods) {
  console.log(...foods);
}

const food1 = "pizza";
const food2 = "hamburger";
const food3 = "hotdog";
const food4 = "sushi";
const food5 = "ramen";

openFridge(food1, food2, food3, food4, food5);

openFridge1(food1, food2, food3, food4, food5);

function sum(...numbers) {
  let result = 0;
  for (let number of numbers) {
    result += number;
  }

  return result;
}

function average(...numbers) {
  let result = 0;
  for (let number of numbers) {
    result += number;
  }

  return result / numbers.length;
}
console.log(sum(0, 1, 2));
console.log(average(0, 1, 2));

function combineStrings(...strings) {
  return strings.join(" ");
}

const fullName = combineStrings("Mr.", "SpongeBob", "Squarepants", "III");
console.log(fullName);
