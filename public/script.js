async function fetchWeather() {
    const button = document.getElementById("fetchBtn");

    try {
        if (button) button.disabled = true;

        const response = await fetch("/api/readings", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Failed to fetch weather data");
        }

        await loadReadings();
        await loadCurrent();

    } catch (err) {
        console.error(err);
        alert("Error fetching weather data. Please try again.");
    } finally {
        if (button) button.disabled = false;
    }
}

async function loadReadings() {
    try {
        const response = await fetch("/api/readings/last24");

        if (!response.ok) {
            throw new Error("Failed to load readings");
        }

        const readings = await response.json();
        const table = document.getElementById("readings");

        if (!table) return;

        table.innerHTML = "";

        readings.forEach(reading => {
            table.innerHTML += `
                <tr>
                    <td>${reading.temperature}</td>
                    <td>${reading.humidity}</td>
                    <td>${new Date(reading.timestamp).toLocaleString()}</td>
                </tr>
            `;
        });
    } catch (err) {
        console.error(err);
    }
}

async function loadCurrent() {
    try {
        const response = await fetch("/api/readings/current");

        if (!response.ok) {
            throw new Error("Failed to load current reading");
        }

        const reading = await response.json();

        if (!reading) return;

        const temperature = document.getElementById("temperature");
        const humidity = document.getElementById("humidity");

        if (temperature) temperature.textContent = reading.temperature + " °C";
        if (humidity) humidity.textContent = reading.humidity + " %";

    } catch (err) {
        console.error(err);
    }
}

async function deleteReadings() {
    try {
        const response = await fetch("/api/readings", {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete readings");
        }

        await loadReadings();
        await loadCurrent();

    } catch (err) {
        console.error(err);
        alert("Error deleting readings");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadReadings();
    loadCurrent();
});
