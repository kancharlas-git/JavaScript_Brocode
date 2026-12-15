//Array of Objects

const fruits = [
  { name: "apple", color: "red", calories: 95 },
  { name: "orange", color: "orance", calories: 85 },
  { name: "banana", color: "yellow", calories: 105 },
  { name: "coconut", color: "white", calories: 45 },
  { name: "pineapple", color: "yellow", calories: 65 },
];

console.log(fruits[0].name);
console.log(fruits[0].color);
console.log(fruits[0].calories);

fruits.push({ name: "grapes", color: "purple", calories: 62 });
console.log(JSON.stringify(fruits));

fruits.pop();
console.log(JSON.stringify(fruits));

const newFruits = fruits.slice(1, 2);
console.log(JSON.stringify(newFruits));
console.log(JSON.stringify(fruits));

//----------------For Each
fruits.forEach((fruit) => console.log(fruit));
fruits.forEach((fruit) => console.log(fruit.name));
fruits.forEach((fruit) => console.log(fruit.color));
fruits.forEach((fruit) => console.log(fruit.calories));

//................Map
const fruitNames = fruits.map((fruit) => fruit.name);
console.log(fruitNames);
const fruitColors = fruits.map((fruit) => fruit.color);
console.log(fruitColors);
const fruitCalories = fruits.map((fruit) => fruit.calories);
console.log(fruitCalories);

//....................Filter
const yellowFruits = fruits.filter((fruit) => fruit.color === "yellow");
console.log(yellowFruits);
const lowCalFruits = fruits.filter((fruit) => fruit.calories < 100);
console.log(lowCalFruits);

//.............reduce
const highCalorieFruits = fruits.reduce((accumulator, element) =>
  accumulator.calories > element.calories ? accumulator : element,
);
console.log(highCalorieFruits);

const lowCaloriesFruits = fruits.reduce((accumulator, element) =>
  accumulator.calories < element.calories ? accumulator : element,
);
console.log(lowCaloriesFruits);
