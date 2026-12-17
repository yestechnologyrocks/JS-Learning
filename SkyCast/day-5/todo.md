Day 5: Polish and deploy
Goal: a live, mobile-friendly app whose look changes with the weather.

// Background follows the weather
document.body.className = ''; // reset
if (code === 0) document.body.classList.add('sunny');
else if (code <= 48) document.body.classList.add('cloudy');
else if (code <= 82) document.body.classList.add('rainy');
else document.body.classList.add('stormy');

body { transition: background 0.6s ease; }
body.sunny { background: linear-gradient(135deg, #f9d423, #ff4e50); }
body.cloudy { background: linear-gradient(135deg, #bdc3c7, #2c3e50); }
body.rainy { background: linear-gradient(135deg, #4b79a1, #283e51); }
body.stormy { background: linear-gradient(135deg, #232526, #414345); }

Checklist
☐ Background gradient changes with the current weather, with a smooth transition
☐ Show the date and time of the last update
☐ Responsive: forecast cards wrap or scroll sideways on screens under 600px
☐ Press Enter to search, and keyboard focus is visible on buttons
☐ Write a README.md: features, screenshot, live link, and credit to Open-Meteo
☐ Deploy on GitHub Pages or Netlify
☐ Test the live link on a phone, including "My location"
