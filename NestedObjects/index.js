//Nested Ojects - Objects inside objects. useful for represening the complex data structres

const person = {
  fullName: "Spongebob Squarepants",
  age: 30,
  isStudent: true,
  hobbies: ["karate", "jellyfishing", "cooking"],
  address: {
    street: "124 Conch St.",
    city: "Bikini Bottom",
    country: "Intl. Waters",
  },
};

// console.log(person.fullName);
// console.log(person.fullNamagee);
// console.log(person.isStudent);
// console.log(person.hobbies[0] + " " + person.hobbies[1]);
// console.log(person.address.street);
// console.log(person.address.city);
// console.log(person.address.country);

console.log("****************************************************************");
for (let property in person.address) {
  console.log(person.address[property]);
}
