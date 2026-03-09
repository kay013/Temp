const axios = require('axios');
const ClimateData = require('../models/ClimateData');

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

const cities = ['London', 'New York', 'Tokyo', 'São Paulo', 'Rio de Janeiro'];

async function fetchWeatherData() {
  for (const city of cities) {
    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`);
      const data = response.data;

      const climateData = new ClimateData({
        location: {
          city: data.name,
          country: data.sys.country,
          lat: data.coord.lat,
          lon: data.coord.lon
        },
        temperature: data.main.temp,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        weather: data.weather[0].description
      });

      await climateData.save();
      console.log('Weather data saved for', city);
    } catch (error) {
      console.error('Error fetching weather data for', city, ':', error.message);
    }
  }
}

module.exports = { fetchWeatherData };