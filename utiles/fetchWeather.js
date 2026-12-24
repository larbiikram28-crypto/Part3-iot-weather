const axios = require("axios");
let cachedData = null;
let lastFetch = 0;
let pendingRequest = null;

async function fetchWeather(forceRefresh = false) {
    const now = Date.now();

    if (
        !forceRefresh &&
        cachedData &&
        now - lastFetch < 15 * 60 * 1000
    ) {
        return cachedData;
    }

    if (pendingRequest) {
        return pendingRequest;
    }

    pendingRequest = (async () => {
        try {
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
            lastFetch = Date.now();

            return data;

        } catch (err) {
            if (err.response?.status === 429 && cachedData) {
                return cachedData;
            }

            throw err;

        } finally {
            pendingRequest = null;
        }
    })();

    return pendingRequest;
}

module.exports = fetchWeather;
