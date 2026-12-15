let numbers = [1, 2, 3, 4, 5];

function display(element) {
  console.log(element);
}

function double(element, index, array) {
  array[index] = element * element;
}

function triple(element, index, array) {
  array[index] = element * 3;
}

function square(element, index, array) {
  array[index] = Math.pow(element, 2);
}

function cube(element, index, array) {
  array[index] = Math.pow(element, 3);
}
numbers.forEach(double);
numbers.forEach(display);
console.log(
  "***********************************************************************",
);
numbers.forEach(triple);
numbers.forEach(display);
console.log(
  "***********************************************************************",
);
numbers.forEach(square);
numbers.forEach(display);
console.log(
  "***********************************************************************",
);
numbers.forEach(cube);
numbers.forEach(display);
console.log(
  "***********************************************************************",
);
console.log(
  "#################################################################################################",
);

let fruits = ["Apple", "Banana", "coconut", "orange"];

function display(element) {
  console.log(element);
}

function upperCase(element, index, array) {
  array[index] = element.toUpperCase();
}

function lowerCase(element, index, array) {
  array[index] = element.toLowerCase();
}

function capitalize(element, index, array) {
  array[index] =
    element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();
}

fruits.forEach(upperCase);
fruits.forEach(display);

console.log(
  "***********************************************************************",
);

fruits.forEach(lowerCase);
fruits.forEach(display);

console.log(
  "***********************************************************************",
);

fruits.forEach(capitalize);
fruits.forEach(display);

console.log(
  "***********************************************************************",
);
