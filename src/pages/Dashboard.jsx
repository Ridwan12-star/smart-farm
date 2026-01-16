import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import SensorCard from "../components/SensorCard";
import WeatherPanel from "../components/WeatherPanel";
import YieldChart from "../components/YieldChart";
import AdviceCard from "../components/AdviceCard";

import { sensorData } from "../data/sensors";
import { predictYield } from "../utils/predictYield";
import { getWeather, getForecast } from "../utils/fetchWeather";
import { getPlantingAdvice } from "../utils/farmingAdvisor";

export default function Dashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) navigate("/");

  const { crop, location } = state || {};

  const [sensors, setSensors] = useState(sensorData);
  const [weather, setWeather] = useState(null);
  const [yieldData, setYieldData] = useState([]);
  const [advice, setAdvice] = useState("");

  // 🌦 Fetch weather by location
  useEffect(() => {
    async function loadWeather() {
      const current = await getWeather(location);
      const forecast = await getForecast(location);
      setWeather({ ...current, forecast });
    }
    loadWeather();
  }, [location]);

  // 🌱 Sensor simulation + AI
  useEffect(() => {
    if (!weather) return;

    const interval = setInterval(() => {
      setSensors((prev) => {
        const updated = prev.map((s) => ({
          ...s,
          value:
            s.name === "Soil Moisture"
              ? Math.floor(40 + Math.random() * 30)
              : s.name === "Temperature"
              ? Math.floor(24 + Math.random() * 6)
              : Math.floor(60 + Math.random() * 20),
        }));

        setYieldData(predictYield(updated, weather));

        const soil = updated.find((s) => s.name === "Soil Moisture")?.value;
        const ai = getPlantingAdvice(weather.forecast, soil, crop);
        setAdvice(ai);

        return updated;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [weather, crop]);

  if (!weather) return <p className="p-6">Loading weather data...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="mb-6">
        <h1 className="text-4xl font-bold text-green-600">
          Smart Farming Dashboard 🌱
        </h1>
        <p className="text-gray-700">
          Crop: <b>{crop}</b> | Location: <b>{weather.location}</b>
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {sensors.map((s) => (
          <SensorCard key={s.name} {...s} />
        ))}
      </div>

      <WeatherPanel weather={weather} />

      <AdviceCard advice={advice} />

      <YieldChart data={yieldData} />
    </div>
  );
}
