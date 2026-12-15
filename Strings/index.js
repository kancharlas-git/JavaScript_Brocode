let userName = "Bro Code";

console.log(userName.charAt(0));
console.log(userName.charAt(1));

console.log(userName.indexOf("o"));
console.log(userName.lastIndexOf("o"));
console.log(userName.length);

userName = "Bro Code  ";
console.log(userName.trim());
console.log(userName.trim().toUpperCase());
console.log(userName.trim().toLowerCase());

console.log(userName.repeat(3));
console.log(userName.startsWith("B"));
console.log(userName.startsWith(" "));
console.log(userName.endsWith(" "));

userName = "BroCode  ";
console.log(userName.includes("o"));
console.log(userName.trim().includes(" "));

let phoneNumber = "123-456-7890";
console.log(phoneNumber.replaceAll("-", ""));
console.log(phoneNumber.replaceAll("-", "/"));

console.log(phoneNumber.padStart(15, 0));
console.log(phoneNumber.padEnd(20, 0));

const fullName = "Broseph Code";

let firstName = fullName.slice(0, 7);
console.log(firstName);
let lastname = fullName.slice(8);
console.log(lastname);

firstName = fullName.slice(0, fullName.indexOf(" "));
console.log(firstName);
lastname = fullName.slice(fullName.indexOf(" ") + 1);
console.log(lastname);

const email = "test@gmail.com";
console.log(email.slice(0, email.indexOf("@")));
console.log(email.slice(email.indexOf("@") + 1));

//Method Chaining

let username = window.prompt("Enter username");
console.log(
  username.trim().charAt(0).toUpperCase() + userName.slice(1).toLowerCase(),
);
