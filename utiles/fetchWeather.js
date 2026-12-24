const axios = require("axios");

let cachedData = null;
let lastFetch = 0;

async function fetchWeather() {
    const now = Date.now();

    if (cachedData && now - lastFetch < 30 * 60 * 1000) {
        return cachedData;
    }

    const response = await axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
            params: {
                latitude: 36.75,
                longitude: 3.06,
                current: "temperature_2m,relative_humidity_2m"
            },
            timeout: 15000
        }
    );

    const data = {
        temperature: response.data.current.temperature_2m,
        humidity: response.data.current.relative_humidity_2m,
        timestamp: new Date()
    };

    cachedData = data;
    lastFetch = now;

    return data;
}

module.exports = fetchWeather;
