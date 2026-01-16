import React from "react";
import "./AIAdvisor.css";

const AIAdvisor = ({ weather, crop }) => {
    if (!weather || !crop) return null;

    // Simple rule-based "AI" logic
    const getAdvice = () => {
        let status = "neutral"; // good, bad, neutral
        let message = "";

        // Check rain probability for next few days (from forecast if available, or just current condition simplistically)
        // Since we only pass 'weather' (current) here in the simplest integration, let's use current condition + temp
        // In a real app, we'd analyze the full forecast array passed down.
        // For this prototype, I'll assume `weather` object might have simple flags or we rely on condition string.

        const isRaining = weather.condition.toLowerCase().includes("rain") || weather.condition.toLowerCase().includes("drizzle");
        const temp = weather.temperature;

        // Logic per crop
        let harvestTime = "";
        switch (crop) {
            case "rice":
                harvestTime = "12 - 16 weeks";
                if (isRaining || temp > 25) {
                    status = "good";
                    message = "This is an excellent time for planting Rice! Rice thrives in warm, wet conditions. The current rainfall will help reduce your irrigation costs and ensure the seedlings establish quickly. Ensure your field has good water retention to maximize the benefit of this weather. Keep monitoring the water levels in your paddy.";
                } else {
                    status = "neutral";
                    message = "Conditions are stable, but Rice requires significant water to grow well. Since it is currently not raining heavily, please ensure you have a reliable irrigation system ready before planting. The temperature is acceptable, but water is your main limiting factor right now. Monitor soil moisture closely. Without supplemental water, yields may suffer.";
                }
                break;
            case "corn":
                harvestTime = "10 - 14 weeks";
                if (isRaining) {
                    status = "bad";
                    message = "Avoid planting Corn right now. Heavy rain during sowing can cause the seeds to rot before they germinate, or wash them away entirely. It is best to wait for a 2-3 day window of drier weather to allow the seeds to settle. Soil that is too wet can also lead to poor root development. Check the forecast for a dry spell.";
                } else if (temp > 18 && temp < 30) {
                    status = "good";
                    message = "These are perfect conditions for Corn! The temperature is in the ideal range for rapid germination. Soil moisture should be just right for the seeds to sprout without rotting. Proceed with planting, but space your rows correctly for maximum yield. Expect strong initial growth with this weather.";
                } else {
                    status = "neutral";
                    message = "You can plant Corn, but conditions are merely average. Ensure your soil is well-drained and fertilized to compensate. The temperature is okay, but keep an eye on the forecast for any sudden temperature drops or storms. Use mulch if possible to retain stable soil conditions. Planting now is a moderate risk.";
                }
                break;
            case "wheat":
                harvestTime = "14 - 17 weeks";
                if (isRaining) {
                    status = "bad";
                    message = "It is risky to plant Wheat during heavy rain. Excessive moisture can lead to fungal diseases like root rot or rust affecting young seedlings. Wet soil also makes it difficult for machinery to operate without compacting the earth. Wait for the soil to dry out slightly before sowing. Disease pressure is currently high.";
                } else if (temp > 10 && temp < 25) {
                    status = "good";
                    message = "Fantastic weather for Wheat. The cool and dry air helps prevent disease and encourages strong root development. Wheat prefers these lower temperatures for starting which leads to better tillering later. Get your seeds in the ground now for a healthy start. Yield potential looks high with this start.";
                } else {
                    status = "neutral";
                    message = "Conditions are acceptable for Wheat. It is a hardy crop, but you may see slower initial growth compared to optimal conditions. Ensure the soil has not compacted due to recent weather. Watch out for pests that might thrive in this specific weather. It's a safe bet, but not the best possible start.";
                }
                break;
            case "tomato":
                harvestTime = "10 - 12 weeks";
                if (temp < 15) {
                    status = "bad";
                    message = "It is too cold for Tomatoes right now. They are sensitive to low temperatures, which can stunt growth or kill seedlings entirely. Planting now would likely result in poor fruit set or slow plant development. Consider starting them in a greenhouse or waiting for warmer weather. Heat is essential for Tomatoes.";
                } else {
                    status = "good";
                    message = "Your local climate is currently great for Tomatoes. They love this warmth! Ensure they get plenty of sunlight and consistent watering to prevent blossom end rot later on. Staking them early is also a good idea given the vigorous growth expected. Watch for pests that also love this warm weather.";
                }
                break;
            case "potato":
                harvestTime = "12 - 16 weeks";
                if (temp > 28) {
                    status = "bad";
                    message = "It is currently too hot for Potatoes. High soil temperatures can inhibit tuber formation, leading to very low yields. Potatoes need cool soil to initiate healthy tubers. Planting now risks the plants focusing on leaves rather than the potatoes themselves. Wait for a cooler spell.";
                } else {
                    status = "good";
                    message = "Excellent conditions for Potatoes! The cooler temperature is perfect for tuber development. Ensure you hill the soil properly as they grow to prevent greening. This weather minimizes the risk of heat stress on the new plants. Expect a good harvest if pests are managed well.";
                }
                break;
            case "carrot":
                harvestTime = "10 - 12 weeks";
                status = "neutral";
                message = "Carrots are quite hardy and can tolerate these conditions well. The most important factor for you now is soil quality—ensure it is loose, sandy, and free of stones for straight roots. Water consistently to keep the roots sweet and crisp. Thinning the seedlings early will be crucial. This weather is fine for a standard crop.";
                break;
            case "cassava":
                harvestTime = "9 - 12 months";
                if (temp > 20) {
                    status = "good";
                    message = "Cassava is a tough, drought-tolerant crop that loves this heat. It is a great time to plant stem cuttings as they will root quickly in this warmth. Ensure the soil is well-drained, as Cassava hates 'wet feet' (waterlogging). This weather sets the stage for a strong root system. It is a very low-risk crop right now.";
                } else {
                    status = "neutral";
                    message = "Cassava can survive, but growth might be slow if the temperature drops too low. It prefers consistent warmth to establish well. If planting now, ensure the cuttings are healthy and free from mosaic virus. You might want to wait for slightly warmer days for the best results. It will grow, but patience is required.";
                }
                break;
            default:
                harvestTime = "Unknown";
                message = `Conditions are ${weather.condition} at ${temp}°C. We don't have specific rules for this crop yet, but the weather is generally mild. Proceed with standard care, ensuring the soil is prepared and pests are managed. Monitor the crop closely for the first few weeks. Check local agricultural guides for more specifics.`;
                status = "neutral";
        }

        // Calculate Score based on status
        let score = 0;
        if (status === "good") score = Math.floor(Math.random() * (98 - 85) + 85); // 85-98%
        else if (status === "neutral") score = Math.floor(Math.random() * (65 - 45) + 45); // 45-65%
        else score = Math.floor(Math.random() * (30 - 10) + 10); // 10-30%

        return { status, message, harvestTime, score };
    };

    const advice = getAdvice();

    return (
        <div className={`ai-advisor glass-panel status-${advice.status}`}>
            <div className="advisor-header">
                <span className="robot-icon">🤖</span>
                <div className="header-text">
                    <h3>AI Farm Advisor</h3>
                    <span className="match-score">{advice.score}% Match</span>
                </div>
            </div>
            <p className="advice-text">"{advice.message}"</p>

            <div className="harvest-time">
                <span className="time-icon">⏳</span>
                <span><strong>Estimated Harvest:</strong> {advice.harvestTime}</span>
            </div>
        </div>
    );
};

export default AIAdvisor;
