console.log(Math.PI);

let x = 3.21;
let y = 2;
let z;

let x1 = 3.99;

z = Math.round(x); // to the nearest integer

console.log(`After round of ${x}: ${z}`);
console.log(Math.round(x1));

let x2 = 3.99;

console.log(`After floor of ${x2}: ${Math.floor(x2)}`); // to the floor value
console.log(`After ceil of ${x2}: ${Math.ceil(x2)}`); // to the ceiling value

console.log(`After truncating ${x2}: ${Math.trunc(x2)}`); // eliminte the decmal part

console.log(`2 pwer of 2 is ${Math.pow(2, 2)}`);
console.log(`2 power of 3 is ${Math.pow(2, 3)}`);

console.log(`Sqrt of 81 is ${Math.sqrt(81)}`);

console.log(`Absolute value of -3.21 is ${Math.abs(-3.21)}`);

let x3 = 3;
let y3 = 2;
let z3 = 1;

console.log(`Max of ${x3}, ${y3}, ${z3} is ${Math.max(x3, y3, z3)}`);
console.log(`Min of ${x3}, ${y3}, ${z3} is ${Math.min(x3, y3, z3)}`);
