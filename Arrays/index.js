let fruits = ["apple", "banana", "coconut"];

//push mehtod to add element to the end
fruits.push("orange");
console.log(fruits); //["apple", "banana", "coconut","orange"];

//pop mehtod to remove element at the end
fruits.pop();
console.log(fruits); //["apple", "banana", "coconut"]
fruits.pop();
console.log(fruits); //["apple", "banana"]

//unshift mehtod to add element at the begining
fruits.unshift("coconut");
console.log(fruits);

fruits.unshift("orange");
console.log(fruits);

//shift mehtod to remove element at the begining
fruits.shift();
console.log(fruits);

fruits.shift();
console.log(fruits);

fruits = ["apple", "banana", "coconut", "orange"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

console.log("#############################################");

for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]);
}

console.log("#############################################");

for (let fruit of fruits) {
  console.log(fruit);
}

console.log("#############################################");

for (let i in fruits) {
  console.log(fruits[i]);
}

console.log("#############################################");

fruits.forEach((fruit) => {
  console.log(fruit);
});

console.log("#############################################");

fruits.forEach((fruit, index) => {
  console.log(`${index}:${fruit}`);
});
