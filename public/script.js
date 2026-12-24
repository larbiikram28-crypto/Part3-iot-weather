async function fetchWeather() {
    await fetch("/api/readings", {
        method: "POST"
    });

    await loadReadings();
}

async function loadReadings() {
    const response = await fetch("/api/readings");
    const readings = await response.json();

    const table = document.getElementById("readings");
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
}

async function deleteReadings() {
    await fetch("/api/readings", {
        method: "DELETE"
    });

    await loadReadings();
}

loadReadings();