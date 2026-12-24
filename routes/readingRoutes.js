const express = require("express");
const router = express.Router();
const Reading = require("../models/Reading");
const fetchWeather = require("../utiles/fetchWeather");

router.post("/readings", async (req, res) => {
    try {
        const data = await fetchWeather(true);
        const reading = await Reading.create(data);
        res.status(201).json({
            message: "Reading saved successfully",
            reading
        });

    } catch (err) {
        console.error("Fetch error:", {
            message: err.message,
            status: err.response?.status,
            data: err.response?.data
        });

        res.status(503).json({
            message: "Weather service temporarily unavailable",
            details: err.message
        });
    }
});

router.get("/readings/current", async (req, res) => {
    try {
        const reading = await Reading.findOne().sort({ timestamp: -1 });
        res.json(reading);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get("/readings/last24", async (req, res) => {
    try {
        const date = new Date(Date.now() - 24 * 60 * 60 * 1000);

        const readings = await Reading.find({
            timestamp: { $gte: date }
        }).sort({ timestamp: -1 });

        res.json(readings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get("/readings", async (req, res) => {
    try {
        const readings = await Reading.find().sort({ timestamp: -1 });
        res.json(readings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.delete("/readings", async (req, res) => {
    try {
        await Reading.deleteMany({});
        res.json({ message: "All readings deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
