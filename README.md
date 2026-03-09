# Environmental Monitor Backend

This is the backend for an environmental monitoring application that detects climate changes and earthquakes.

## Features

- Fetches weather data from OpenWeatherMap API
- Fetches earthquake data from USGS API
- Stores data in MongoDB
- Provides REST API endpoints to retrieve data
- Scheduled data fetching every hour

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Set up environment variables in `.env`:
   - `MONGODB_URI`: Your MongoDB connection string
   - `OPENWEATHER_API_KEY`: Get from https://openweathermap.org/api
   - `USGS_API_URL`: Already set to the USGS API

3. Start MongoDB (if running locally)

4. Run the server:
   ```
   npm start
   ```

   Or for development:
   ```
   npm run dev
   ```

## API Endpoints

- `GET /api/climate`: Get recent climate data
- `GET /api/earthquakes`: Get recent earthquake data

## Technologies

- Node.js
- Express
- MongoDB with Mongoose
- Axios for API calls
- Node-cron for scheduling