Day 4: Real-world features (history, units, location)
Goal: the app remembers recent searches, switches between °C and °F, and can use the user's current location.
// Recent searches (keep the last 5, no duplicates)
let recent = JSON.parse(localStorage.getItem('recent')) || [];
function addRecent(city) {
recent = [city, ...recent.filter(c => c !== city)].slice(0, 5);
localStorage.setItem('recent', JSON.stringify(recent));
}

// °C to °F
const toF = c => Math.round(c \* 9 / 5 + 32);

// Current location
navigator.geolocation.getCurrentPosition(
pos => loadWeather(pos.coords.latitude, pos.coords.longitude, 'Your location'),
() => status.textContent = 'Location permission denied'
);
Checklist
☐ Save the last 5 searched cities and show them as clickable chips under the search bar
☐ Clicking a chip loads that city's weather
☐ Unit toggle switches all temperatures between °C and °F without calling the API again
☐ Remember the chosen unit in localStorage
☐ "My location" button uses navigator.geolocation
☐ On page load, show the last searched city automatically
☐ Push to GitHub
