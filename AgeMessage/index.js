const myAge = document.getElementById("ageText");
const btnSubmit = document.getElementById("btnSubmit");
const labelMessage = document.getElementById("message");
let age;

btnSubmit.onclick = function () {
  age = myAge.value;
  age = Number(age);

  if (age >= 100) {
    labelMessage.textContent = `You are too old to get into this site`;
  } else if (age === 0) {
    labelMessage.textContent = `You are just born. You cant enter this site`;
  } else if (age >= 18) {
    labelMessage.textContent = `You are eligible to enter this site`;
  } else if (age < 0) {
    labelMessage.textContent = `Age can not be less than 0`;
  } else {
    labelMessage.textContent = `You must be 18+ years old to enter this site`;
  }
};
