//Static =keyword that defines properties or methods that belons to the the class itself rather than objects(
// class owns anything static)

class User {
  static userCount = 0;

  constructor(username) {
    this.username = username;
    User.userCount++;
  }

  sayHello() {
    console.log(`Hello, mu username is ${this.username}`);
  }

  static getUserCount() {
    console.log(User.userCount);
  }
}

const user1 = new User("Spongebob");
user1.sayHello();
console.log(`User count is ${User.userCount}`);
User.getUserCount();

const user2 = new User("Patrick");
user2.sayHello();
console.log(`User count is ${User.userCount}`);
User.getUserCount();


