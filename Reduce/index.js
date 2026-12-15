//Reduce method --reduce the elements of an array to a single array
const prices = [5, 30, 10, 25, 15, 20];

const total = prices.reduce(sum);
console.log(total);

function sum(accumulator, element) {
  return accumulator + element;
}

console.log(
  "**********************************************************************",
);

const grades = [75, 50, 90, 80, 65, 95];

const maxGrade = grades.reduce(max);
const minGrade = grades.reduce(min);

console.log(`Max Grade is ${maxGrade}`);
console.log(`Min Grade is ${minGrade}`);

function max(accumulator, element) {
  return Math.max(accumulator, element);
}

function min(accumulator, element) {
  return Math.min(accumulator, element);
}

console.log(
  "**********************************************************************",
);
