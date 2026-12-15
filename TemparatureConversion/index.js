let textBox = document.getElementById("textBox");

let toFahrenhit = document.getElementById("toFahrenhit");
let toCelsius = document.getElementById("toCelsius");

//let btnSubmit = document.getElementById("btnSubmit");
let result = document.getElementById("result");
let temp;

function calculate() {
  if (toFahrenhit.checked) {
    temp = Number(textBox.value);
    temp = (temp * 9) / 5 + 32;
    result.textContent = temp.toFixed(1) + "F";
  } else if (toCelsius.checked) {
    temp = Number(textBox.value);
    temp = (temp - 32) * (5 / 9);
    result.textContent = temp.toFixed(1) + "c";
  } else {
    result.textContent = "Please select a radion button for conversion";
  }
}
