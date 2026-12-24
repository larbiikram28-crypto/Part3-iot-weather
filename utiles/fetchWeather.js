const axios = require('axios');

let cachedData = null;
let lastFetch = 0;

async function fetchweather() {
    const now = Date.now();

    if (cachedData && now - lastFetch < 30 * 60 * 1000) {
        return cachedData;
    }

    const res = await axios.get(
        "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m"
    );

    const data = {
        temperature: res.data.current.temperature_2m,
        humidity: res.data.current.relative_humidity_2m,
        timestamp: new Date()
    };

    cachedData = data;
    lastFetch = now;

    return data;
}

module.exports = fetchweather;
