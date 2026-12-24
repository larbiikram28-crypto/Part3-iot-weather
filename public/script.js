async function fetchWeather() {
    const button = document.getElementById("fetchBtn");

    try {
        button.disabled = true;
        button.textContent = "Loading...";
        const response = await fetch("/api/readings", {
            method: "POST"
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.details || result.message);
        }

        await loadReadings();
        await loadCurrent();
        alert("Weather reading saved successfully!");

    } catch (err) {
        console.error("Fetch error:", err);

        alert("Weather service is temporarily unavailable.");
    } finally {
        button.disabled = false;
        button.textContent = "Fetch Now";
    }
}
