const myButton = document.getElementById("mybutton");
const myButton1 = document.getElementById("mybutton1");

// console.log(`mybutton: ${myButton}`);
// console.log(`mybutton1: ${myButton1}`);
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");
const label4 = document.getElementById("label4");
const label5 = document.getElementById("label5");
const label6 = document.getElementById("label6");
let randomNumber1;
let randomNumber2;
let randomNumber3;
const min = 1;
const max = 6;

myButton.onclick = function () {
  randomNumber1 = Math.floor(Math.random() * (max - min + 1)) + min;
  randomNumber2 = Math.floor(Math.random() * (max - min + 1)) + min;
  randomNumber3 = Math.floor(Math.random() * (max - min + 1)) + min;

  label1.textContent = randomNumber1;
  label2.textContent = randomNumber2;
  label3.textContent = randomNumber3;
};

myButton1.onclick = function () {
  randomNumber1 = Math.floor(Math.random() * max) + min;
  randomNumber2 = Math.floor(Math.random() * max) + min;
  randomNumber3 = Math.floor(Math.random() * max) + min;

  label4.textContent = randomNumber1;
  label5.textContent = randomNumber2;
  label6.textContent = randomNumber3;
};
