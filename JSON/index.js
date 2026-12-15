//JSON=(Java script Oject Notation) data-interchange format
//Used for exchanging data between a server and a web application
//JSON File, Array,Object or Array of Ojjects

//JSON.stringify()=converts JS Object to a JSON string
//JSON.parse()=converts a JSON String to a JS Object

//JSON.Stringify
const names = ["Spongebob", "Patrcik", "Squidward"];
const jsonString = JSON.stringify(names);
console.log(jsonString);

console.log(jsonString[0]);
console.log(jsonString.length);

const person = {
  name: "Spongebob",
  age: 30,
  isEmployed: true,
  hobbies: ["Jellyfishing", "Karate", "Cooking"],
};
const jsonString1 = JSON.stringify(person);
console.log(jsonString1);

const people = [
  {
    name: "Spongebob",
    age: 30,
    isEmployed: true,
  },
  {
    name: "patrick",
    age: 34,
    isEmployed: true,
  },
  {
    name: "Sandy",
    age: 34,
    isEmployed: false,
  },
  {
    name: "Squidward",
    age: 27,
    isEmployed: false,
  },
];

const jsonString2 = JSON.stringify(people);
console.log(`People ${jsonString2}`);

//JSON.Parse()
const names1 = `["Spongebob", "Patrcik", "Squidward"]`;
const person1 = `{
 "name": "Spongebob",
  "age": 30,
  "isEmployed": true,
  "hobbies": ["Jellyfishing", "Karate", "Cooking"]
}`;

const people1 = `[
  {
    "name": "Spongebob",
    "age": 30,
    "isEmployed": true
  },
  {
    "name": "patrick",
    "age": 34,
    "isEmployed": true
  },
  {
    "name": "Sandy",
    "age": 34,
    "isEmployed": false
  },
  {
    "name": "Squidward",
    "age": 27,
    "isEmployed": false
  }
]`;

const parsednames1 = JSON.parse(names1);
console.log(parsednames1);
console.log(parsednames1.length);
console.log(parsednames1[0]);

const parsedperson1 = JSON.parse(person1);
console.log(parsedperson1);

const parsedpeople1 = JSON.parse(people1);
console.log(parsedpeople1);

//fetch()

fetch("names.json")
  .then((response) => response.json())
  .then((value) => console.log(value));

fetch("person.json")
  .then((response) => response.json())
  .then((value) => console.log(value));

fetch("people.json")
  .then((response) => response.json())
  .then((value) => console.log(value));

fetch("people.json")
  .then((response) => response.json())
  .then((values) =>
    values.forEach((element) => {
      console.log(element.name);
    }),
  );

fetch("people.json")
  .then((response) => response.json())
  .then((values) =>
    values.forEach((value) => {
      console.log(value.age);
    }),
  );

fetch("people.json")
  .then((response) => response.json())
  .then((values) =>
    values.forEach((value) => {
      console.log(value.isEmployed);
    }),
  );
