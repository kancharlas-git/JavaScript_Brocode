//Inheritance : allows a new class to inherit properties and methods from an existing class(parent->child): helps with code reusability

class Animal {
  alive = true;

  eat() {
    console.log(`This ${this.name} is eating`);
  }

  sleep() {
    console.log(`This ${this.name} is sleeping`);
  }
}

class Rabbit extends Animal {
  name = "rabbit";
  run() {
    console.log(`This ${this.name} is running`);
  }
}

class Fish extends Animal {
  name = "fish";

  swim() {
    console.log(`This ${this.name} is swimming`);
  }
}

class Hawk extends Animal {
  name = "hawk";

  run() {
    console.log(`This ${this.name} is running`);
  }
}

const rabbit = new Rabbit();
const fish = new Fish();
const hawk = new Hawk();

rabbit.alive = false;
console.log(`Is rabbit alive ${rabbit.alive}`);
console.log(`Is fish alive ${fish.alive}`);

rabbit.run();
fish.swim();
hawk.run();
