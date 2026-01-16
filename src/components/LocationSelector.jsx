import React, { useState } from "react";
import "./LocationSelector.css";

const LocationSelector = ({ onLocationSelect }) => {
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleManualSubmit = (e) => {
        e.preventDefault();
        setErrorMsg("");
        if (city.trim()) {
            onLocationSelect(city);
        }
    };

    const handleGeolocation = () => {
        if (!navigator.geolocation) {
            setErrorMsg("Geolocation is not supported by this browser.");
            return;
        }

        setLoading(true);
        setErrorMsg("");

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                onLocationSelect({ lat: latitude, lon: longitude });
                setLoading(false);
            },
            (err) => {
                console.error("Error getting location:", err);
                let message = "Could not get your location.";
                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        message = "Location permission denied. Please enable it in settings.";
                        break;
                    case err.POSITION_UNAVAILABLE:
                        message = "Location information is unavailable.";
                        break;
                    case err.TIMEOUT:
                        message = "The request to get user location timed out.";
                        break;
                    default:
                        message = "An unknown error occurred.";
                        break;
                }
                setErrorMsg(message);
                setLoading(false);
            },
            options
        );
    };

    return (
        <div className="location-selector glass-panel">
            <h2>📍 Where is your farm?</h2>
            {errorMsg && <div className="error-message-inline">{errorMsg}</div>}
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
