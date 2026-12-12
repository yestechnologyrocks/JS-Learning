Day 3: Forecast, icons, loading and errors
Goal: show a 5-day forecast with icons, a loading message while data arrives, and friendly errors when something goes wrong.

The API returns a number called weather_code instead of text. Convert it:
function describe(code) {
if (code === 0) return { text: 'Clear sky', icon: '☀️' };
if (code <= 3) return { text: 'Partly cloudy', icon: '⛅' };
if (code <= 48) return { text: 'Fog', icon: '🌫️' };
if (code <= 67) return { text: 'Rain', icon: '🌧️' };
if (code <= 77) return { text: 'Snow', icon: '❄️' };
if (code <= 82) return { text: 'Showers', icon: '🌦️' };
return { text: 'Thunderstorm', icon: '⛈️' };
}

// Day name from a date string like "2026-12-10"
const day = new Date(dateString).toLocaleDateString('en-IN', { weekday: 'short' });

// Error handling
try {
status.textContent = 'Loading...';
// fetch calls here
status.textContent = '';
} catch (error) {
status.textContent = 'Something went wrong. Check your internet and try again.';
}

Checklist
☐ Write describe(code) and use it for the current weather icon and text
☐ Write showForecast() that loops over daily.time and builds 5 cards (day name, icon, max / min)
☐ Show "Loading..." while fetching and hide it after
☐ Wrap the fetch calls in try / catch
☐ If the city is not found (data.results is missing), show "City not found"
☐ Ignore empty searches
☐ Push to GitHub
