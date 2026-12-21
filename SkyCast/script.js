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

const locationButton = document.querySelector("#location-btn");
const lastUpdated = document.querySelector("#last-updated");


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

    const data = await response.json();

    return data;

  } 

  function describe(code) {
    if (code === 0) return { text: "Clear sky", icon: "☀️" };
    if (code <= 3) return { text: "Partly cloudy", icon: "⛅" };
    if (code <= 48) return { text: "Fog", icon: "🌫️" };
    if (code <= 67) return { text: "Rain", icon: "🌧️" };
    if (code <= 77) return { text: "Snow", icon: "❄️" };
    if (code <= 82) return { text: "Showers", icon: "🌦️" };
    return { text: "Thunderstorm", icon: "⛈️" };
  }

  // Function to update the weather information on the page
  function showCurrent(city, weather) {
    cityName.textContent = city.country ?`${city.name}, ${city.country}` : city.name;

    const temp = convertTemperature(weather.current.temperature_2m);
console.log(temp);
    temperature.textContent = `${Math.round(temp)}°${currentUnit}`;

    const weatherInfo = describe(weather.current.weather_code);

    icon.textContent = weatherInfo.icon;

    condition.textContent = weatherInfo.text;

    changeBackground(weather.current.weather_code);

    humidity.textContent = `${weather.current.relative_humidity_2m}%`;

    wind.textContent = `${weather.current.wind_speed_10m} km/h`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const cityName = searchInput.value.trim();

    //Ignore empty input
    if (!cityName) {
      status.textContent = "Please enter a city name.";
      return;
    }

    try {
      status.textContent = "Loading...";

      const city = await getCoordinates(cityName);

      //Check if city exists
      if (!city) {
        status.textContent = "City not found. Please enter a valid city name.";
        return;
      }

      await loadWeather(city);

      //Display current weather
      addRecentCity(city);

      // Clear status message
      status.textContent = "";

      // Clear input after successful search
      searchInput.value = "";

    } catch (error) {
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
        weekday: "short",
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
             <strong>${Math.round(maxTemp)}°${currentUnit}</strong> 
             <p >${Math.round(minTemp)}°${currentUnit}</p>
            </div>
        `;

      //Appneds the card to the forecast section.
      forecast.appendChild(card);
    }
  }

  // recentCities searches (keep the last 5, no duplicates)
  let recentCities = JSON.parse(localStorage.getItem("recentCities")) || [];

  function addRecentCity(city) {
    // Remove duplicate cities by name
    recentCities = recentCities.filter(c =>
      c && c.name.toLowerCase() !== city.name.toLowerCase()
    );
    // Add latest searched city at the beginning
    recentCities.unshift(city);

    // Keep only last 5 cities
    recentCities = recentCities.slice(0, 5);

    localStorage.setItem("recentCities", JSON.stringify(recentCities));

    displayRecentCities();
  }

  function displayRecentCities() {

    recentContainer.innerHTML = " ";

    recentCities.forEach(city => {

      if (!city) return;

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

    const weather = await getWeather(city.latitude, city.longitude);

    currentWeatherData = { city, weather };

    //Save temperature for city chip
    city.temperature = weather.current.temperature_2m;

    showCurrent(city, weather);
    showForecast(weather.daily);

    updateLastUpdated();

    displayRecentCities();

  }

  unitToggle.addEventListener("click", () => {

    currentUnit = currentUnit === "C" ? "F" : "C";

    //Remember selected unit
    localStorage.setItem("temperatureUnit", currentUnit);

    //Update button text 
    unitToggle.textContent = currentUnit === "C" ? "°C / °F" : "°F / °C";

    if (currentWeatherData) {
      showCurrent(currentWeatherData.city, currentWeatherData.weather);
      showForecast(currentWeatherData.weather.daily);
    }

    //Update recent city chips
    displayRecentCities();
  });

  //conversion function
  function convertTemperature(temp) {
    if (currentUnit === "F") {
      return (temp * 9) / 5 + 32;
    }
    return temp;
  }

  function formatTemperature(celsius) {
    const temp = convertTemperature(celsius);
    return `${Math.round(temp)}°${currentUnit}`;
  }

  //location button
  locationButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
      status.textContent = "Geolocation is not supported.";
      return;
    }
    status.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const city = {
          name: "My Location",
          latitude: latitude,
          longitude: longitude,
        };

        const weather = await getWeather(latitude, longitude);

        showCurrent(city, weather);

         // Clear status message
      status.textContent = "";

      },

      (error) => {
        status.textContent = "Unable to access your location.";
      },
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


  function changeBackground(code) {

    document.body.className = ""; // Reset background classes
    if (code === 0) {
      document.body.classList.add("sunny");
    } else if (code <= 48) {
      document.body.classList.add("cloudy");
    } else if (code <= 82) {
      document.body.classList.add("rainy");
    } else {
      document.body.classList.add("stormy");
    }
  }

  function updateLastUpdated() {
    const now = new Date();
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
     day: '2-digit',
     month: 'short',
     year: 'numeric'
    }).format(now);

    lastUpdated.textContent = 
    `Last updated: ${formattedDate} 
    ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}`;
  }
