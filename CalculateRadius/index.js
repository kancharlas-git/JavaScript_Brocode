const PI = 3.141159;
let radius;
let circumference;

document.getElementById("mySubmit").onclick = function () {
  radius = document.getElementById("myInput").value;
  circumference = 2 * PI * radius;
  document.getElementById("myH3").textContent = circumference + "cm";
};
