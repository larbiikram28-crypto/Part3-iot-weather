const express=require('express')
const router =express.Router();
const Reading=require("../models/Reading")
const fetchWeather = require("../utiles/fetchWeather")

router.post("/readings", async (req, res) => {
    try {
        const data = await fetchWeather();
        const reading = await Reading.create(data);
        res.json(reading);
    } catch (err) {
        console.error("Fetch error:", err.message);
        res.status(503).json({
            message: "Weather service temporarily unavailable"
        });
    }
});

router.get("/readings/current", async (req, res) => {
const reading = await Reading.findOne().sort({ timestamp: -1 });
res.json(reading);
});

router.get("/readings/last24", async (req, res) => {
const date = new Date(Date.now() - 24 * 60 * 60 * 1000);

const readings = await Reading.find({
    timestamp: { $gte: date }
});

res.json(readings)
});

router.get("/readings", async (req, res) => {
const readings = await Reading.find();
res.json(readings);
});

router.delete("/readings", async (req, res) => {
        await Reading.deleteMany({});
        res.json({ message: "All readings deleted" });
    } );

module.exports = router;
