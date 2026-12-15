let timer = null;
let isRunning = false;
let startTime = 0;
let elapsedTime = 0;
let display = document.getElementById("display");

function start() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(update, 10);
    isRunning = true;
  }
  console.log(startTime);
  console.log(timer);
}

function stop() {
  if (isRunning) {
    clearInterval(timer);
    elapsedTime = Date.now() - startTime;
    isRunning = false;
  }
}

function reset() {
  clearInterval(timer);
  isRunning = false;
  startTime = 0;
  elapsedTime = 0;
  display.textContent = "00:00:00:00";
}

function update() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;

  let hours = Math.floor(elapsedTime / 3600000);
  let mins = Math.floor((elapsedTime % 3600000) / 60000);
  let secs = Math.floor((elapsedTime / 1000) % 60);
  let millisec = Math.floor((elapsedTime % 1000) / 10);

  hours = hours.toString().padStart(2, "0");
  mins = mins.toString().padStart(2, "0");
  secs = secs.toString().padStart(2, "0");
  millisec = millisec.toString().padStart(2, "0");

  display.textContent = `${hours}:${mins}:${secs}:${millisec}`;
}
