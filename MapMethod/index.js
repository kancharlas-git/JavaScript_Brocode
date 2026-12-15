//Map method -- ForEach mehtod alters the original array, where as Map method  generates a new array

//accepts a call back function and applies that function on all elements of the array
const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(square);
const cubes = numbers.map(cube);
console.log(`Numbers are ${numbers}`);
console.log(`Squares are ${squares}`);
console.log(`Cubes are ${cubes}`);

function square(element) {
  return Math.pow(element, 2);
}

function cube(element) {
  return Math.pow(element, 3);
}

const students = ["Spongebob", "Patrick", "Squiward", "Sandy"];

function uppercase(element) {
  return element.toUpperCase();
}

function lowercase(element) {
  return element.toLowerCase();
}

console.log(students.map(lowercase));

console.log(
  "*****************************************************************************************",
);

const dates = ["2014-1-10", "2025-2-20", "2026-3-30"];
const formattedDates = dates.map(formatDates);

console.log(formattedDates);

function formatDates(element) {
  const parts = element.split("-");
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}
