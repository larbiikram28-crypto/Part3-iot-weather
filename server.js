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
const data = await fetchWeather();
await Reading.create(data);
console.log("Weather reading saved");
}

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas connected");
        app.listen(PORT, () => {
            console.log("Server running on http://localhost:3000");
        });
    })
    .catch(err => {
        console.log("MongoDB error:", err.message);
    });
setInterval(fetchAndStore, 60 * 60 * 1000);
