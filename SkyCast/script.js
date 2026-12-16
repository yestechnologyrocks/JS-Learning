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

const recentContainer = document.querySelector("#recent");
const unitToggle = document.querySelector("#unit-toggle");

const locationButton = document.querySelector("#location-btn")

   let currentUnit = localStorage.getItem("temperatureUnit") || "C";
   let currentWeatherData = null;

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

const temp =convertTemperature(weather.current.temperature_2m);

temperature.textContent = `${Math.round(temp)}°${currentUnit}`;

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

const cityName = searchInput.value.trim();

//Ignore empty input
if (!cityName) {
    status.textContent = "Please enter a city name."
    return;
}

try {
status.textContent = "Loading...";

const city = await getCoordinates(cityName);

 await loadWeather(city)

//Display current weather
 addRecentCity(city);


// Clear status message
status.textContent = "";

    // Clear input after successful search
     searchInput.value = "";

}catch (error) {
   
    status.textContent = "Somthing went wrong. Please try again.";
     console.error(error);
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
        const maxTemp = convertTemperature(daily.temperature_2m_max[i]);
        const minTemp = convertTemperature(daily.temperature_2m_min[i]);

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

// recentCities searches (keep the last 5, no duplicates)
let recentCities = JSON.parse(localStorage.getItem('recentCities')) || [];

function addRecentCity(city) {
recentCities = [city, ...recentCities.filter(c => c !== city)].slice(0, 5);
localStorage.setItem('recentCities', JSON.stringify(recentCities));

displayRecentCities();
}

function displayRecentCities() {
   recentContainer.innerHTML = " ";

   recentCities.forEach((city) => {
    const button = document.createElement("button");

    button.textContent = city.name;
    button.classList.add("city-chip");

    button.addEventListener("click", () => {
    loadWeather(city);

    });

    recentContainer.appendChild(button);
   });
   }

   async function loadWeather(city) {
  try {
    status.textContent = "Loading weather...";

    const weather = await getWeather(city.latitude, city.longitude);

    currentWeatherData = {
      city: city,
      weather: weather
    };

    showCurrent(city, weather);
    showForecast(weather.daily);

    status.textContent = "";

  } catch (error) {
    status.textContent = "Unable to load weather.";
    console.error(error);
  }
   }




   unitToggle.addEventListener("click", () => {

    currentUnit = currentUnit === "C" ? "F" : "C";

    //Remember selected unit
    localStorage.setItem("temperatureUnit", currentUnit);

  if(currentWeatherData) {
    showCurrent (
        currentWeatherData.city,
        currentWeatherData.weather
    );
    showForecast(currentWeatherData.weather.daily); 
  }
   });


   //conversion function
   function convertTemperature(temp) {

    if (currentUnit === "F") {
        return (temp * 9/5)+ 32;
    }
    return temp;
   }

//location button 
locationButton.addEventListener("click", () => {
    if(!navigation.geolocation) {
        status.textContent = "Geolocation is not supported."
        return;
    }
    status.textContent = "Getting your location...";

    navigation.geolocation.getCurrentPosition(
        async (position) => {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const city = {
                name: "My Location",
                latitude: latitude,
                longitude: longitude
            };

            await loadWeather(city);
        },

        (error) => {
            status.textContent = "Unable to access your location.";
            console.log(error);
        }
    );
});

window.addEventListener("DOMContentLoaded", () => {

    //restore temperature unit
    unitToggle.textContent = currentUnit === "C" ? "°C / °F" : "°F / °C";

    //Display recent cities
    displayRecentCities();

    //load last searched city
    if (recentCities.length > 0) {

        const lastCity = recentCities[0];
        
        loadWeather(lastCity);
    }
});