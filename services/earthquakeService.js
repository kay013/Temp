const axios = require('axios');
const EarthquakeData = require('../models/EarthquakeData');

const USGS_API_URL = process.env.USGS_API_URL;

async function fetchEarthquakeData() {
  try {
    const response = await axios.get(USGS_API_URL);
    const data = response.data;

    for (const feature of data.features) {
      const properties = feature.properties;
      const geometry = feature.geometry;

      const earthquakeData = new EarthquakeData({
        magnitude: properties.mag,
        location: {
          place: properties.place,
          lat: geometry.coordinates[1],
          lon: geometry.coordinates[0]
        },
        depth: geometry.coordinates[2],
        timestamp: new Date(properties.time),
        url: properties.url
      });

      await earthquakeData.save();
    }
    console.log('Earthquake data saved');
  } catch (error) {
    console.error('Error fetching earthquake data:', error.message);
  }
}

module.exports = { fetchEarthquakeData };