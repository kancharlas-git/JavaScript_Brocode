// call function=a function that is passed as an argument to another function

function hello(callback) {
  console.log("Hello");
  callback();
}

function wait() {
  console.log("Wait...");
}

function leave() {
  console.log("leave....");
}

hello(wait);
console.log("*****************************");
hello(leave);

console.log(
  "********************************************************************************************",
);

function sum(callback, x, y) {
  let result = x + y;
  callback(result);
}

function displayConsoleLog(result) {
  console.log(result);
}

sum(displayConsoleLog, 8, 4);
