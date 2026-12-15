class person {
  constructor(firstname, lastname, age) {
    this.firstname = firstname;
    this.lastname = lastname;
    this.age = age;
  }

  set firstname(newFirstname) {
    if (typeof newFirstname === "string" && newFirstname.length > 0) {
      this._firstname = newFirstname;
    } else {
      console.error("first name must be a string with lenght >0");
    }
  }

  set lastname(newLastname) {
    if (typeof newLastname === "string" && newLastname.length > 0) {
      this._lastname = newLastname;
    } else {
      console.error("last name must be a string with lenght >0");
    }
  }

  set age(newage) {
    if (typeof newage === "number" && newage > 0) {
      this._age = newage;
    } else {
      console.error("age must be a number which is greater than  >0");
    }
  }

  get firstname() {
    return this._firstname;
  }

  get lastname() {
    return this._lastname;
  }

  get age() {
    return this._age;
  }
}

const Person1 = new person(1000, 1200, "pizza");

console.log(Person1.firstname);
console.log(Person1.lastname);
console.log(Person1.age);

const Person2 = new person("Spongebob", "Sparepants", 1000);

console.log(Person2.firstname);
console.log(Person2.lastname);
console.log(Person2.age);
