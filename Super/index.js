//Super keyword is used to call the Parent class consructor and access parent class properties and methods
//this =this object
//super= this parent

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  move(speed) {
    console.log(`this moves at a speed of ${speed}mph`);
  }
}

class Rabbit extends Animal {
  constructor(name, age, runSpeed) {
    super(name, age);
    this.runSpeed = runSpeed;
  }

  run() {
    console.log(`this ${this.name} is running`);
    super.move(this.runSpeed);
  }
}

class Fish extends Animal {
  constructor(name, age, swimSpeed) {
    super(name, age);
    this.swimSpeed = swimSpeed;
  }

  swim() {
    console.log(`this ${this.name} is swimming`);
    super.move(this.swimSpeed);
  }
}

class Hawk extends Animal {
  constructor(name, age, flySpeed) {
    super(name, age);
    this.flySpeed = flySpeed;
  }

  fly() {
    console.log(`this ${this.name} is flying`);
    super.move(this.flySpeed);
  }
}

const rabbit1 = new Rabbit("rabbit", 20, 40);
const fish1 = new Fish("fish", 20, 60);
const hawk1 = new Hawk("hawk", 20, 80);

rabbit1.run();
fish1.swim();
hawk1.fly();
