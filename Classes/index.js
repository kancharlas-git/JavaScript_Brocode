// Constructor - Special method for definng the properties and methods of objects

function Car(make, model, year, color) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.color = color;
  this.drive = function () {
    console.log(`You are driving the ${this.model}`);
  };
}

const car1 = new Car("Ford", "Mustang", 2024, "Red");
const car2 = new Car("Chevrolet", "Camaro", 2025, "Blue");
const car3 = new Car("Dodge", "Charger", 2026, "Silver");

console.log(
  "**********************Car1 Properties*******************************",
);

console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);
car1.drive();
console.log(
  "**********************Car2 Properties*******************************",
);

console.log(car2.make);
console.log(car2.model);
console.log(car2.year);
console.log(car2.color);
