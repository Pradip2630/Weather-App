
async function getWeather(cityName) {

    let city = cityName || document.getElementById("cityInput").value.trim();

    let error = document.getElementById("error");

    if (city === "") {
        error.innerText = "Please enter city name";
        return;
    }

    try {
        error.innerText = "Loading...";

        // Get city coordinates
        let cityResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!cityResponse.ok) {
            throw new Error("City search failed");
        }

        let cityData = await cityResponse.json();

        if (!cityData.results || cityData.results.length === 0) {
            throw new Error("City not found!");
        }

        let location = cityData.results[0];

        // Get weather
        let weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day`
        );

        if (!weatherResponse.ok) {
            throw new Error("Weather data not available");
        }

        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        // Display data
        document.getElementById("city").innerText =
            location.name + ", " + location.country;

        document.getElementById("temperature").innerText =
            current.temperature_2m + "°C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").innerText =
            current.wind_speed_10m + " km/h";

        document.getElementById("description").innerText =
            getWeatherDescription(current.weather_code);

        document.getElementById("icon").innerText =
            getWeatherIcon(current.weather_code, current.is_day);

        error.innerText = "";

    }
    catch (error) {
        document.getElementById("error").innerText =
            error.message;
    }
}


// Weather description
function getWeatherDescription(code) {

    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    if (code <= 82) return "Rain Showers";
    if (code <= 86) return "Snow Showers";
    if (code <= 99) return "Thunderstorm";

    return "Unknown";
}


// Weather icon
function getWeatherIcon(code, isDay) {

    if (code === 0) return isDay ? "☀️" : "🌙";
    if (code <= 3) return "🌤️";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    if (code <= 82) return "🌦️";
    if (code <= 86) return "🌨️";
    if (code <= 99) return "⛈️";

    return "🌍";
}


// Default Pune weather on page load
window.addEventListener("DOMContentLoaded", function () {
    getWeather("Pune");
});
