// Select html elements
console.log("SkyCast JavaScript connected!");
const form = document.querySelector("#search-form");

const searchInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");

const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temp");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

const status = document.querySelector("#status");
const condition = document.querySelector("#condition");

const icon = document.querySelector("#icon");


async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch coordinates.");
    }
    const data = await response.json();

    // console.log(data);

    if (!data.results || data.results.length === 0) {
      throw new Error("City not found.");
    }

    return data.results[0]; // { name, country, latitude, longitude }
  } catch (error) {
    console.log(error.message);
    return null;
  }
}

//Get weather data from Open-Meteo API

async function getWeather(lat, lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto";

    try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();

    console.log("Weather data:", data);

    return data;

  } catch (error) {
    console.log(error.message);
  }
}

function getWeatherIcon(code) {

    if (code === 0) {
        return "☀️";
    }

    if (code === 1) {
        return "🌤️";
    }

    if (code === 2) {
        return "⛅";
    }

    if (code === 3) {
        return "☁️";
    }

    if ([45, 48].includes(code)) {
        return "🌫️";
    }

    if ([51, 53, 55].includes(code)) {
        return "🌦️";
    }

    if ([61, 63, 65].includes(code)) {
        return "🌧️";
    }

    if ([71, 73, 75, 77].includes(code)) {
        return "❄️";
    }

    if ([80, 81, 82].includes(code)) {
        return "🌦️";
    }

    if ([95, 96, 99].includes(code)) {
        return "⛈️";
    }

    return "🌡️";
}

// Function to update the weather information on the page
function showCurrent(city, weather) {

cityName.textContent = `${city.name}, ${city.country}`;

  temperature.textContent =
    `${Math.round(weather.current.temperature_2m)}°C`;

   wetherIcontextContent = 
       getWeatherIcon(weather.current.weather_code);

  humidity.textContent =
    `${weather.current.relative_humidity_2m}%`;

  wind.textContent =
    `${weather.current.wind_speed_10m} km/h`;

    condition.textContent =
    getWeatherCondition(weather.current.weather_code);

}


form.addEventListener('submit', async (event) => {
event.preventDefault();

const city = searchInput.value.trim();
if (!city) {
    status.textContent = "Please enter a city name";
    return;
}
status.textContent = "Searching...";

const place = await getCoordinates(city);
if (!place) {
    status.textContent = "City not found";
    return;
}
const weather = await getWeather(
    place.latitude, place.longitude);
    
if (!weather) {
    status.textContent = "Unable to get weather information";
    return;
}

console.log(weather); // explore it first!

TODO: showCurrent(place, weather);

status.textContent = "";

    // Clear input after successful search
     searchInput.value = "";
});