// Event Listener = Listen for specific events to create interative web pages
// events: click, mouseevent, mouseout
// .addEventListener(event, anomymous function);

const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");

myBox.addEventListener("click", changeColor);

function changeColor() {
  myBox.style.backgroundColor = "red";
  myBox.textContent = "OUCH!!";
}

myBox.addEventListener("mouseover", () => {
  myBox.style.backgroundColor = "yellow";
  myBox.textContent = "Dont do it";
});

myBox.addEventListener("mouseout", () => {
  myBox.style.backgroundColor = "lightgreen";
  myBox.textContent = "Click Me!!";
});

function changeColor() {
  myButton.style.backgroundColor = "red";
  myButton.textContent = "OUCH!!";
}

myBox.addEventListener("mouseover", () => {
  myButton.style.backgroundColor = "yellow";
  myButton.textContent = "Dont do it";
});

myBox.addEventListener("mouseout", () => {
  myButton.style.backgroundColor = "lightgreen";
  myButton.textContent = "Click Me!!";
});
