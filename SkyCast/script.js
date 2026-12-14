// Select html elements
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
const forecast = document.querySelector("#forecast");


//Get city cooredinates
async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch coordinates.");
    }
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return null;
    }

    return data.results[0]; // { name, country, latitude, longitude }
  }

//Get weather data from Open-Meteo API

async function getWeather(lat, lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    return await response.json();

}

function describe(code) {

if (code === 0) return { text: 'Clear sky', icon: '☀️' };
if (code <= 3) return { text: 'Partly cloudy', icon: '⛅' };
if (code <= 48) return { text: 'Fog', icon: '🌫️' };
if (code <= 67) return { text: 'Rain', icon: '🌧️' };
if (code <= 77) return { text: 'Snow', icon: '❄️' };
if (code <= 82) return { text: 'Showers', icon: '🌦️' };
return { text: 'Thunderstorm', icon: '⛈️' };
   
}

// Function to update the weather information on the page
function showCurrent(city, weather) {

cityName.textContent = `${city.name}, ${city.country}`;

  temperature.textContent =
    `${Math.round(weather.current.temperature_2m)}°C`;

  const weatherInfo = describe(weather.current.weather_code);
  
    icon.textContent = weatherInfo.icon;

   condition.textContent = weatherInfo.text;

  humidity.textContent =
    `${weather.current.relative_humidity_2m}%`;

  wind.textContent =
    `${weather.current.wind_speed_10m} km/h`;   

}


form.addEventListener('submit', async (event) => {
event.preventDefault();

const city = searchInput.value.trim();

//Ignore empty input
if (!city) {
    return;
}

try {
status.textContent = "Loading...";

const place = await getCoordinates(city);

if (!place) {
    status.textContent = "City not found";
    return;
}
const weather = await getWeather(
    place.latitude,
    place.longitude
);

//Display current weather
 showCurrent(place, weather);

//Display 5-day forecast
 showForecast(weather.daily);

// Clear status message
status.textContent = "";

    // Clear input after successful search
     searchInput.value = "";

}catch (error) {
    console.error(error);
    status.textContent = "Somthing went wrong. Please try again.";
}
});

function showForecast(daily) {
    forecast.innerHTML = ""; // Clear previous forecast

// Loop through the next 5 days of forecast data
    for (let i = 0; i < 5; i++) {

        //Gets the day name.
        const date = new Date(daily.time[i] + "T00:00:00");

        const dayName = date.toLocaleDateString("en-US", { 
            weekday: "short" 
        });

        // Gets the weather icon and description.
        const weatherInfo = describe(daily.weather_code[i]);

        // Gets maximum and minimum temperatures.
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);

        // Creates a forecast card.
        const card = document.createElement("div");
        card.classList.add("forecast-card");

        card.innerHTML = `
            <h3>${dayName}</h3>
            <div class="forecast-icon">${weatherInfo.icon}</div>
            <p>${weatherInfo.text}</p>

            <div class= "forecast-temp">
             <strong>${maxTemp}°C</strong> 
             <p >${minTemp}°C</p>
            </div>
        `;

        //Appneds the card to the forecast section.
        forecast.appendChild(card);
    }
}