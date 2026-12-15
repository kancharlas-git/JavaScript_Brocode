// Event Listener = Listen for specific events to create interative web pages
// events: keydown,keyup
// .addEventListener(event, anomymous function);
const myBox = document.getElementById("myBox");

document.addEventListener("keydown", (event) => {
  console.log(`${event.key}`);
  myBox.textContent = ":(";
  myBox.style.backgroundColor = "red";
});

document.addEventListener("keyup", (event) => {
  console.log(`${event.key}`);
  myBox.textContent = ":)";
  myBox.style.backgroundColor = "lightgreen";
});

myBox.style.to
