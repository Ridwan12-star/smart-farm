import React from "react";
import "./CropSelector.css";

const crops = [
    { id: "corn", name: "Corn (Maize)", icon: "🌽" },
    { id: "rice", name: "Rice", icon: "🌾" },
    { id: "wheat", name: "Wheat", icon: "🍞" },
    { id: "tomato", name: "Tomato", icon: "🍅" },
    { id: "potato", name: "Potato", icon: "🥔" },
    { id: "carrot", name: "Carrot", icon: "🥕" },
    { id: "cassava", name: "Cassava", icon: "🍠" },
];

const CropSelector = ({ selectedCrop, onSelectCrop }) => {
    return (
        <div className="crop-selector glass-panel">
            <h2>🌱 Select Your Crop</h2>
            <div className="crops-grid">
                {crops.map((crop) => (
                    <div
                        key={crop.id}
                        className={`crop-card ${selectedCrop === crop.id ? "selected" : ""}`}
                        onClick={() => onSelectCrop(crop.id)}
                    >
                        <div className="crop-icon">{crop.icon}</div>
                        <div className="crop-name">{crop.name}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CropSelector;
