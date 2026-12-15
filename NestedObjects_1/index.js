//Nested Ojects - Objects inside objects. useful for represening the complex data structres

class person {
  constructor(name, age, ...address) {
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

class Address {
  constructor(street, city, country) {
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

const person1 = new person(
  "Spongebob",
  30,
  "124 Constreet",
  "Bikini Bottom",
  "Int. Waters",
);
const person2 = new person(
  "Patrick",
  31,
  "125 Constreet",
  "Bikini Bottom",
  "Int. Waters",
);
const person3 = new person(
  "Squidward",
  32,
  "126 Constreet",
  "Bikini Bottom",
  "Int. Waters",
);

console.log(person1.name);
console.log(person1.age);
console.log(person1.address);
console.log(person1.address.street);
console.log(person1.address.city);
console.log(person1.address.country);

console.log(
  "******************************************************************************",
);

console.log(person2.name);
console.log(person2.age);
console.log(person2.address);
console.log(person2.address.street);
console.log(person2.address.city);
console.log(person2.address.country);

console.log(
  "******************************************************************************",
);

console.log(person3.name);
console.log(person3.age);
console.log(person3.address);
console.log(person3.address.street);
console.log(person3.address.city);
console.log(person3.address.country);

console.log(
  "******************************************************************************",
);