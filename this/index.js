//this - reference to the object where THIS is used. this can not be used with arrow functions
const person1 = {
  firstName: "Spongebob",
  lastName: "Squarepants",
  favFood: "pizza",
  age: 30,
  isEmployed: true,
  sayHello: function () {
    console.log(`Hi I am ${this.firstName} and i am ${this.age} years old`);
  },
  eat: () => {
    console.log("I am eating egg noodles");
  },
};

console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);
person1.sayHello();
person1.eat();

const person2 = {
  firstName: "Patrick",
  lastName: "star",
  age: 42,
  isEmployed: false,
  sayHello: function () {
    console.log("Hello, I am patrick......");
  },
  eat: () => {
    console.log("I am eating roast beef, chicken and Pizza");
  },
};

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);
person2.sayHello();
person2.eat();
