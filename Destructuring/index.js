//destructuring =extract values from arrays and objects, then assign them to variables in a convenient way
// [] = to perform array destructuring
// {} = to perform object destructuring

//EXAMPLE 1
// Swap the values in two variables

let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a);
console.log(b);

//EXAMPLE 2
// Swap the elements in an array

const colors = ["red", "green", "blue", "black", "white"];
[colors[0], colors[4]] = [colors[4], colors[0]];

console.log(colors);

//EXAMPLE3
// Assign array elements to variables

const colors1 = ["red", "green", "blue", "black", "white"];
const [firstColor, secondColor, thirdColor, ...extraColors] = colors1;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);

//EXAMPLE4
// Extract values from Objects

const person1 = {
  firstName: "Spongebob",
  lastName: "SquarePants",
  age: 30,
  job: "Fry cook",
};

const person2 = {
  firstName: "Patrick",
  lastName: "Star",
  age: 34,
};

// const { firstName,; lastName, age, job } = person1;

// console.log(`Person1 firstname: ${firstName}`);
// console.log(`Person1 lastname: ${lastName}`);
// console.log(`Person1 age: ${age}`);
// console.log(`Person1 age: ${job}`);

const { firstName, lastName, age, job = "unemployed" } = person2;

console.log(`Person2 firstname: ${firstName}`);
console.log(`Person2 lastname: ${lastName}`);
console.log(`Person2 age: ${age}`);
console.log(`Person2 age: ${job}`);

//EXAMPLE5
//Destructure in function parameters

const person3 = {
  firstName: "Spongebob",
  lastName: "SquarePants",
  age: 30,
  job: "Fry cook",
};

const person4 = {
  firstName: "Patrick",
  lastName: "Star",
  age: 34,
};

function displayPerson({ firstName, lastName, age, job = "Unemployed" }) {
  console.log(`name: ${firstName} ${lastName}`);
  console.log(`age: ${age}`);
  console.log(`job: ${job}`);
}

displayPerson(person3);

console.log(
  "***********************************************************************",
);

displayPerson(person4);
