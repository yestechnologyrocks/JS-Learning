# SkyCast -- Weather Forecast App

SkyCast is a simple, responsive weather application built with **HTML,
CSS, and JavaScript**. It uses the free [Open-Meteo
API](https://open-meteo.com/) to search for a city and display its
current weather conditions and a five-day forecast.

## Features

-   **Search by city:** Enter a city name to view its weather.
-   **Current weather:** View the temperature, weather condition,
    humidity, wind speed, and weather icon.
-   **Five-day forecast:** See the expected weather condition and
    maximum/minimum temperatures for the next five days.
-   **Celsius and Fahrenheit:** Switch between °C and °F.
-   **Use my location:** Get local weather using the browser's
    Geolocation API.
-   **Recent searches:** Keep up to five recently searched cities for
    quick access.
-   **Remember preferences:** Save the selected temperature unit and
    recent cities in `localStorage`.
-   **Weather-based background:** Change the page background according
    to the current weather, with CSS transitions.
-   **Last updated time:** Display when the weather information was last
    loaded.
-   **Loading and error messages:** Show feedback while searching or
    when a city or location cannot be retrieved.

## Technologies Used

-   HTML5
-   CSS3
-   JavaScript (ES6+)
-   Fetch API
-   Open-Meteo Geocoding API
-   Open-Meteo Forecast API
-   Browser Geolocation API
-   `localStorage`

## APIs Used

SkyCast uses Open-Meteo, so an API key is not required for the endpoints
used in this project.

### 1. Geocoding API

Converts the entered city name into geographic coordinates (latitude and
longitude).

``` text
https://geocoding-api.open-meteo.com/v1/search
```

### 2. Forecast API

Uses latitude and longitude to retrieve current weather and daily
forecast information.

``` text
https://api.open-meteo.com/v1/forecast
```

The app requests current temperature, relative humidity, wind speed,
weather code, and daily weather codes with maximum and minimum
temperatures.

## Getting Started

### 1. Download or clone the project

If the project is hosted on GitHub, clone it using:

``` bash
git clone <https://github.com/yestechnologyrocks/JS-Learning.git>
```

Or download the project ZIP and extract it.

### 2. Open the project

Open the project folder in your code editor, such as Visual Studio Code.

### 3. Run the app

Open `index.html` in a browser. For the best development experience, use
the **Live Server** extension in Visual Studio Code.

> The **Use my location** feature requires the browser to allow location
> access. Geolocation generally works on HTTPS websites and on
> `localhost` during development.

## How to Use

1.  Enter a city name in the search box.
2.  Submit the search to load the current weather and five-day forecast.
3.  Select the temperature button to switch between Celsius and
    Fahrenheit.
4.  Select **My Location** to request weather for your current location.
5.  Select a recent city chip to load that city's weather again.

## Data Storage

SkyCast uses browser `localStorage` to remember:

  -----------------------------------------------------------------------
  Key                                 Purpose
  ----------------------------------- -----------------------------------
  `temperatureUnit`                   Stores the selected temperature
                                      unit (`C` or `F`).

  `recentCities`                      Stores up to five recently searched
                                      cities and their coordinates.
  -----------------------------------------------------------------------

The saved data is stored in the current browser and is not shared
between browsers or devices.

## Project Structure

Your project can be organised like this:

``` text
SkyCast/
├── index.html
├── style.css
└── script.js
```

If your project uses different filenames or folders, update this example
to match your actual structure.

## Possible Future Improvements

-   Add a more detailed hourly forecast.
-   Add a unit preference and accessibility settings panel.
-   Improve location error messages for denied or unavailable
    permissions.
-   Add tests for temperature conversion and weather-code descriptions.
-   Add more detailed weather information, such as sunrise and sunset.

## Acknowledgements

-   Weather data provided by [Open-Meteo](https://open-meteo.com/).
-   Weather icons in the interface use emoji characters.

------------------------------------------------------------------------

**SkyCast** -- Check the weather and plan your day!
