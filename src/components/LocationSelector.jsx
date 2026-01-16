import React, { useState } from "react";
import "./LocationSelector.css";

const LocationSelector = ({ onLocationSelect }) => {
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onLocationSelect(city);
        }
    };

    const handleGeolocation = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    // Reverse geocoding can be done here or just pass lat/lon to weather API
                    // For simplicity we might just pass coords to the parent or fetch city name
                    // Here we will mock fetching city name or just pass a special object
                    // But our fetchWeather supports city name. Let's try to get city name via API or simplified approach
                    // Actually, OpenWeatherMap weather API supports lat/lon too.
                    // Let's pass an object { lat, lon } to parent if we want precise location
                    // BUT fetchWeather currently takes a CITY string.
                    // Let's do a quick reverse geo lookup or modify fetchWeather later.
                    // For now, let's assume the parent handles it or we pass a strictly formatted string or object.
                    // Let's pass the coords and let App.jsx handle it (we might need to update fetchWeather to support coords)

                    // Wait, to keep it simple and compatible with existing fetchWeather which takes 'city',
                    // we might want to stick to manual input OR update fetchWeather.
                    // Let's update fetchWeather to accept {lat, lon} later. For now, let's trigger it.
                    onLocationSelect({ lat: latitude, lon: longitude });
                    setLoading(false);
                },
                (error) => {
                    console.error("Error getting location:", error);
                    alert("Could not get your location. Please enter city manually.");
                    setLoading(false);
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    return (
        <div className="location-selector glass-panel">
            <h2>📍 Where is your farm?</h2>
            <div className="location-actions">
                <button
                    className="geo-btn"
                    onClick={handleGeolocation}
                    disabled={loading}
                >
                    {loading ? "Locating..." : "Use My Current Location"}
                </button>
                <div className="divider"><span>OR</span></div>
                <form onSubmit={handleManualSubmit} className="manual-form">
                    <input
                        type="text"
                        placeholder="Enter City Name (e.g., Accra)"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                    <button type="submit" className="search-btn">Find</button>
                </form>
            </div>
        </div>
    );
};

export default LocationSelector;
