// src/components/WeatherPanel.jsx
import { useEffect, useState } from "react";
import { getForecast } from "../utils/fetchWeather";

export default function WeatherPanel({ weather }) {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const daily = await getForecast();
      setForecast(daily);
    }
    fetchData();
  }, []);

  if (!weather) {
    return (
      <div className="min-h-32 flex items-center justify-center text-gray-500">
        Loading weather...
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-xl">
      {/* Current Weather */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{weather.location}</h2>
          <p className="text-gray-500">{weather.condition}</p>
        </div>
        <div className="flex items-center">
          {weather.icon && (
            <img
              src={weather.icon}
              alt={weather.condition}
              className="w-12 h-12 mr-2"
            />
          )}
          <span className="text-4xl font-bold text-green-600">
            {weather.temperature}°C
          </span>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="flex justify-between space-x-2 overflow-x-auto">
        {forecast.map((day) => (
          <div
            key={day.day}
            className="flex flex-col items-center bg-gray-100 p-3 rounded-lg min-w-[60px]"
          >
            <span className="font-semibold">{day.day}</span>
            {day.icon && (
              <img
                src={day.icon}
                alt={day.condition}
                className="w-10 h-10 my-1"
              />
            )}
            <span className="text-green-600 font-bold">{day.temp}°C</span>
            <span className="text-gray-500 text-sm">{day.condition}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
