const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".city");
const card = document.querySelector(".card");
const apiKey = "ccbc5477e9bfc2ef9038d297ce6be038";

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value;

  if (city) {
    const weatherData = await getWeatherData(city);
    displayWeatherData(weatherData);
  } else {
    displayError("Enter city name");
  }
});

async function getWeatherData(city) {
  const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
  const response = await fetch(apiURL);

  if (!response.ok) {
    throw new Error("Not able to fetch the data");
  }
  return await response.json();
}

function displayWeatherData(data) {
  console.log(data);
  const {
    name: city,
    weather: [{ id, description }],
    main: { temp, humidity },
  } = data;
  card.textContent = "";
  card.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const weatherEmoji = document.createElement("p");

  cityDisplay.textContent = city;
  cityDisplay.classList.add("cityDisplay");
  card.appendChild(cityDisplay);

  tempDisplay.textContent = temp;
  tempDisplay.classList.add("tempDisplay");
  card.appendChild(tempDisplay);

  humidityDisplay.textContent = humidity;
  humidityDisplay.classList.add("himidityDisplay");
  card.appendChild(humidityDisplay);

  descDisplay.textContent = description;
  descDisplay.classList.add("descDisplay");
  card.appendChild(descDisplay);

  weatherEmoji.textContent = getWeatherEmoji(id);
  weatherEmoji.classList.add("descDisplay");
  card.appendChild(weatherEmoji);
}

function displayError(message) {
  const errorElement = document.createElement("p");
  errorElement.textContent = message;
  errorElement.classList.add("errorDisplay");
  card.textContent = "";
  card.display = "flex";
  card.appendChild(errorElement);
}
function getWeatherEmoji(weatherId) {
  switch (true) {
    case weatherId >= 200 && weatherId < 300:
      return "⛈️";
      break;
    case weatherId >= 300 && weatherId < 400:
      return "🌦️";
      break;
    case weatherId >= 500 && weatherId < 600:
      return "🌧️";
      break;
    case weatherId >= 600 && weatherId < 700:
      return "❄️";
      break;
    case weatherId >= 700 && weatherId < 800:
      return "🌫️";
      break;
    case weatherId === 800:
      return "☀️";
      break;
    case weatherId >= 801 && weatherId < 810:
      return "☁️";
      break;
    default:
      return "Unexpected weather";
  }
}
