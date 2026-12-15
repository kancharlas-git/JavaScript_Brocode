function updateClock() {
  const date = new Date();
  console.log(date);

  let hours = date.getHours();
  const meridian = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2, 0);

  let minutes = date.getMinutes().toString().padStart(2, 0);
  let seconds = date.getSeconds().toString().padStart(2, 0);

  let newTime = `${hours}:${minutes}:${seconds} ${meridian}`;

  let timeLabel = document.getElementById("clock");
  timeLabel.textContent = newTime;
}

updateClock();
setInterval(updateClock, 1000);
