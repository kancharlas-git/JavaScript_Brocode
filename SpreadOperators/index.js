/*  Spread operator=... allows an iterable like an array or string to be expanded to separate elements */

const numbers = [1, 2, 3, 4, 5];

let maximum = Math.max(...numbers);
console.log(maximum);

let minimum = Math.min(...numbers);
console.log(minimum);

let username = "Bro Code";
let letters = [...username].join("_");
console.log(letters);

///shallow copy
let fruits = ["apple", "orange", "banana"];
let newFruits = [...fruits];
console.log(fruits);
console.log(fruits);

let vegetables = ["carrots", "celery", "potatoes"];

let foods = [...fruits, ...vegetables, "eggs", "milk"];
console.log(foods);
