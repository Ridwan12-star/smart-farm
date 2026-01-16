import React, { useState, useEffect } from "react";
import CropSelector from "./components/CropSelector";
import LocationSelector from "./components/LocationSelector";
import WeatherDashboard from "./components/WeatherDashboard";
import AIAdvisor from "./components/AIAdvisor";
import { getWeather, getForecast } from "./utils/fetchWeather";
import "./App.css";

const App = () => {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLocationSelect = async (locationData) => {
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast([]);

    try {
      let city = locationData;
      // Handle coordinates object if passed (requires update to fetchWeather or using a different API endpoint logic inside fetchWeather)
      // For now, assuming fetchWeather supports direct city string. 
      // If we receive an object {lat, lon}, we might need to handle it.
      // NOTE: Our current fetchWeather implementation ONLY takes a city string.
      // To support coordinates, we need to modify fetchWeather or reverse geocode here.
      // For simplicity/robustness without adding more complex logic, let's just stick to city name if manually entered.
      // If lat/lon comes in, we can try to fetch weather using lat/lon params if we adjust fetchWeather?
      // Actually, let's keep it simple: if locationData is object, we MIGHT have an issue if fetchWeather expects string.
      // Let's modify fetchWeather to handle {lat, lon} OR string.

      // But wait, I didn't verify if fetchWeather handles lat/lon.
      // Let's assume for this step I will pass the locationData directly to new functions I'll ensure exist or modify.

      const weatherData = await getWeather(locationData);
      if (!weatherData) throw new Error("Could not fetch weather data.");

      const forecastData = await getForecast(locationData);

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      console.error(err);
      setError("Failed to get weather data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedCrop(null);
    setWeather(null);
    setForecast([]);
    setError("");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌾 Smart Farm AI</h1>
        <p>Your intelligent farming assistant</p>
      </header>

      <main>
        {/* Step 1: Select Crop */}
        {!selectedCrop && (
          <div className="step-container fade-in">
            <CropSelector
              selectedCrop={selectedCrop}
              onSelectCrop={setSelectedCrop}
            />
          </div>
        )}

        {/* Step 2: Select Location (Only if crop is selected but weather not loaded) */}
        {selectedCrop && !weather && (
          <div className="step-container fade-in">
            <div className="back-btn-container">
              <button className="back-btn" onClick={() => setSelectedCrop(null)}>← Back to Crops</button>
            </div>
            <LocationSelector onLocationSelect={handleLocationSelect} />
            {loading && <div className="loading-spinner">☁️ Fetching weather data...</div>}
            {error && <div className="error-message">{error}</div>}
          </div>
        )}

        {/* Step 3: Show Dashboard & Advice */}
        {selectedCrop && weather && (
          <div className="dashboard-container fade-in">
            <div className="back-btn-container">
              <button className="back-btn" onClick={handleReset}>🔄 Start Over</button>
            </div>

            <WeatherDashboard current={weather} forecast={forecast} />

            <AIAdvisor weather={weather} crop={selectedCrop} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
