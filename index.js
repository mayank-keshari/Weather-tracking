const apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your key if using real data
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const weatherIcon = document.querySelector("#main-icon");
const bgContainer = document.querySelector("#weather-effect-container");
const body = document.querySelector("body");

// --- 1. CORE FUNCTION TO CHECK WEATHER ---
async function checkWeather(city) {
    try {
        // NOTE: For demo purposes, we will SIMULATE data if no API key is provided
        // Remove this 'if' block to use real API
        if (apiKey === "YOUR_OPENWEATHERMAP_API_KEY") {
            console.log("Using Mock Data (No API Key detected)");
            mockWeatherData(city);
            return;
        }

        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) {
            alert("Invalid City Name");
            return;
        }

        const data = await response.json();
        updateUI(data);

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// --- 2. UPDATE UI & VISUALS ---
function updateUI(data) {
    document.querySelector("#city-name").innerHTML = data.name;
    document.querySelector("#temp-val").innerHTML = Math.round(data.main.temp);
    document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
    document.querySelector("#wind-speed").innerHTML = data.main.wind.speed + " km/h";
    document.querySelector("#weather-desc").innerHTML = data.weather[0].description;
    
    // Update Date
    const now = new Date();
    document.querySelector("#date-time").innerText = now.toDateString();

    const temp = data.main.temp;
    const condition = data.weather[0].main.toLowerCase();

    updateTheme(temp, condition);
}

// --- 3. DYNAMIC THEME & ANIMATION ENGINE ---
function updateTheme(temp, condition) {
    // Reset classes
    body.className = ""; 
    bgContainer.innerHTML = ""; // Clear old particles

    // A. Temperature Based Colors
    if (temp <= 5) {
        body.classList.add("cold");
        createSnow(); // Auto Trigger Snow if cold
        weatherIcon.className = "fa-solid fa-snowflake";
    } else if (temp > 5 && temp <= 15) {
        body.classList.add("cool");
        weatherIcon.className = "fa-solid fa-cloud";
    } else if (temp > 15 && temp <= 25) {
        body.classList.add("warm");
        weatherIcon.className = "fa-solid fa-cloud-sun";
    } else {
        body.classList.add("hot");
        weatherIcon.className = "fa-solid fa-sun";
    }

    // B. Override for specific conditions (Rain)
    if (condition.includes("rain")) {
        body.className = "rainy"; // Override background
        weatherIcon.className = "fa-solid fa-cloud-showers-heavy";
        createRain();
    }
    if (condition.includes("snow")) {
        // Ensure snow effects are active even if temp isn't strictly super low
        if (!body.classList.contains("cold")) body.classList.add("cold");
        createSnow();
    }
}

// --- 4. PARTICLE GENERATORS (Advanced CSS Triggers) ---

function createSnow() {
    // Create 50 snowflakes
    for (let i = 0; i < 50; i++) {
        const flake = document.createElement("div");
        flake.classList.add("snowflake");
        
        // Random positioning and size
        flake.style.left = Math.random() * 100 + "vw";
        flake.style.width = Math.random() * 5 + 2 + "px";
        flake.style.height = flake.style.width;
        
        // Random animation duration
        flake.style.animationDuration = Math.random() * 3 + 2 + "s";
        flake.style.animationDelay = Math.random() * 2 + "s";
        
        bgContainer.appendChild(flake);
    }
}

function createRain() {
    for (let i = 0; i < 100; i++) {
        const drop = document.createElement("div");
        drop.classList.add("rain-drop");
        drop.style.left = Math.random() * 100 + "vw";
        drop.style.animationDuration = Math.random() * 0.5 + 0.4 + "s";
        drop.style.animationDelay = Math.random() * 2 + "s";
        bgContainer.appendChild(drop);
    }
}

// --- MOCK DATA FOR DEMONSTRATION ---
// This runs if you don't put in an API key
function mockWeatherData(city) {
    const mockDb = {
        "london": { name: "London", main: { temp: 4, humidity: 82, wind: { speed: 12 } }, weather: [{ main: "Clouds", description: "chilly clouds" }] },
        "dubai": { name: "Dubai", main: { temp: 35, humidity: 40, wind: { speed: 5 } }, weather: [{ main: "Clear", description: "scorching sun" }] },
        "seattle": { name: "Seattle", main: { temp: 10, humidity: 90, wind: { speed: 15 } }, weather: [{ main: "Rain", description: "moderate rain" }] },
        "new york": { name: "New York", main: { temp: 20, humidity: 60, wind: { speed: 10 } }, weather: [{ main: "Clear", description: "pleasant day" }] }
    };

    const key = city.toLowerCase();
    const data = mockDb[key] || { 
        name: city, 
        main: { temp: Math.floor(Math.random() * 40) - 5, humidity: 50, wind: { speed: 10 } }, 
        weather: [{ main: "Clear", description: "simulated weather" }] 
    };
    
    updateUI(data);
}

// Event Listeners
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(searchBox.value);
});

// Init
checkWeather("London"); // Default start