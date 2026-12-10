Day 2: Talking to an API (fetch + async/await)
Goal: type a city, press Search, and see its real current temperature, humidity and wind.
Key idea: getting weather is two steps. First turn the city name into latitude and longitude,
then ask for the weather at those coordinates.

async function getCoordinates(city) {
const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
const response = await fetch(url);
const data = await response.json();
return data.results[0]; // { name, country, latitude, longitude }
}

async function getWeather(lat, lon) {
const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
'&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code' +
'&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto';
const response = await fetch(url);
return response.json();
}

form.addEventListener('submit', async (event) => {
event.preventDefault();
const place = await getCoordinates(cityInput.value);
const weather = await getWeather(place.latitude, place.longitude);
console.log(weather); // explore it first!
// TODO: showCurrent(place, weather)
});

Checklist
☐ Write getCoordinates() and getWeather() using async / await
☐ console.log the JSON and find where temperature, humidity and wind live
☐ Write showCurrent() that fills city name (with country), temperature, humidity and wind
☐ Round the temperature with Math.round()
☐ Clear the input after search
☐ Push to GitHub

<!-- Guide -->

1. Validations are required for all the fields
2.
