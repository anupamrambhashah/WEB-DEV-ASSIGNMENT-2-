const apiKey = "1a761d3bb408836cd1af3641ce1604c9"; 

function log(message) {
  const logs = document.getElementById("logs");
  logs.innerHTML += `<p>> ${message}</p>`;
}

function addToHistory(city) {
  const history = document.getElementById("history");
  const span = document.createElement("span");
  span.innerText = city;
  history.appendChild(span);
}

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  log("Start");
  log("Fetching data...");

  addToHistory(city);

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    log("Promise resolved");

    const data = await response.json();

    displayWeather(data);

    log("Data displayed");
  } catch (error) {
    log("Error occurred");
  }

  log("End");
}

function displayWeather(data) {
  const weatherDiv = document.getElementById("weatherInfo");

  weatherDiv.innerHTML = `
    <p><b>City:</b> ${data.name}</p>
    <p><b>Temp:</b> ${data.main.temp} °C</p>
    <p><b>Weather:</b> ${data.weather[0].main}</p>
    <p><b>Humidity:</b> ${data.main.humidity}%</p>
    <p><b>Wind:</b> ${data.wind.speed} m/s</p>
  `;
}
``