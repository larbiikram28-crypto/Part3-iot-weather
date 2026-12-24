const axios = require('axios');

async function fetchweather() {

    const res = await axios.get(
        "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m"
    );

    const temperature = res.data.current.temperature_2m;
    const humidity = res.data.current.relative_humidity_2m;

    return {
        temperature: temperature,
        humidity: humidity,
        timestamp: new Date()
    };
}

module.exports = fetchweather;