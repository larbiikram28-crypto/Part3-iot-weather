const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const PORT = process.env.PORT || 3000;
const Reading = require("./models/Reading");
const fetchWeather = require("./utiles/fetchWeather");
const readingRoutes = require("./routes/readingRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api", readingRoutes);

async function fetchAndStore() {
    try {
        const data = await fetchWeather();
        await Reading.create(data);
        console.log("Weather reading saved");
    } catch (err) {
        console.log("Weather error:", err.message);
    }
}

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas connected");
        fetchAndStore();
        setInterval(fetchAndStore, 60 * 60 * 1000);
    })
    .catch(err => {
        console.log("MongoDB error:", err.message);
    });
