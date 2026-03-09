require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cron = require('node-cron');

const { fetchWeatherData } = require('./services/weatherService');
const { fetchEarthquakeData } = require('./services/earthquakeService');
const ClimateData = require('./models/ClimateData');
const EarthquakeData = require('./models/EarthquakeData');

// Initialize Firebase
require('./firebase');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/climate', async (req, res) => {
  try {
    const data = await ClimateData.find({ limit: 100 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/earthquakes', async (req, res) => {
  try {
    const data = await EarthquakeData.find({ limit: 100 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Schedule data fetching every hour
cron.schedule('0 * * * *', () => {
  console.log('Fetching data...');
  fetchWeatherData(); // Fetches for multiple cities
  fetchEarthquakeData();
});

// Initial fetch
fetchWeatherData();
fetchEarthquakeData();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});