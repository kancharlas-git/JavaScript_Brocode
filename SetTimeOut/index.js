//Settimeout =settimeout funciton in java script allows you to schedule the execution of a function after
// an amount of time(in milliseconds)
//settimeout(callback, delay)

// function sayHello() {
//   window.alert("hello");
// }

// setTimeout(sayHello, 3000);

// setTimeout(function () {
//   window.alert("Hello");
// }, 3000);

// setTimeout(() => window.alert("Helllloooooo"), 3000);

//********************************************************************************************* */

const timeoutId = setTimeout(() => window.alert("Hello....cancelling you"));
clearTimeout(timeoutId);
