//Filter method -- Creates a new array by filtering the elements

let numbers = [1, 2, 3, 4, 5, 6, 7];
let evenNums = numbers.filter(isEven);
let oddNums = numbers.filter(isOdd);

console.log(`Even numbers are ${evenNums}`);
console.log(`Odd numbers are ${oddNums}`);

function isEven(element) {
  return element % 2 === 0;
}

function isOdd(element) {
  return element % 2 === 1;
}

console.log(
  "************************************************************************",
);

const ages = [16, 17, 18, 18, 19, 20, 60];

function isAdult(element) {
  return element >= 18;
}

function isChild(element) {
  return element < 18;
}

let adults = ages.filter(isAdult);
let children = ages.filter(isChild);

console.log(adults);
console.log(children);

console.log(
  "************************************************************************",
);

const words = ["apple", "orange", "banana", "kiwi", "pomogranate", "coconut"];
const shortWords = words.filter(short);
const longWords = words.filter(long);

console.log(`Short words are ${shortWords}`);
console.log(`Long words are ${longWords}`);

function short(element) {
  return element.length <= 6;
}

function long(element) {
  return element.length > 6;
}

console.log(
  "************************************************************************",
);
