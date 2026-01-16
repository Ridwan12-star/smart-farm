import React from "react";
import "./WeatherDashboard.css";

const WeatherDashboard = ({ current, forecast }) => {
    if (!current) return null;

    return (
        <div className="weather-dashboard glass-panel">
            <div className="current-weather">
                <h3>📍 {current.location}</h3>
                <div className="main-temp">
                    <img src={current.icon} alt={current.condition} />
                    <span>{current.temperature}°c</span>
                </div>
                <div className="condition">{current.condition}</div>
            </div>

            {forecast && forecast.length > 0 && (
                <div className="forecast-strip">
                    {forecast.map((day, index) => (
                        <div key={index} className="forecast-card">
                            <span className="day-name">{day.day}</span>
                            <img src={day.icon} alt={day.condition} />
                            <span className="day-temp">{day.temp}°</span>
                            <span className="rain-prob">💧 {day.rainProbability}%</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default WeatherDashboard;
