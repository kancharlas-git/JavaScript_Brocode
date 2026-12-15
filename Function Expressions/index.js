//function expressions = a way to define functions as values or variables

const hello = function () {
  console.log("Hello");
};

hello();

setTimeout(hello, 3000);
setTimeout(function () {
  console.log("hello");
}, 3000);

const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(function (element) {
  return Math.pow(element, 2);
});

const cubes = numbers.map(function (element) {
  return Math.pow(element, 3);
});

console.log(squares);
