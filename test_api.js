import axios from "axios";

const API_KEY = "db97d183bdec8da08e7c13e668b27441";
const CITY = "Accra";

async function testWeather() {
    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${API_KEY}`
        );
        console.log("API Success:", response.data);
    } catch (error) {
        console.error("API Error:", error.response ? error.response.data : error.message);
    }
}

testWeather();
