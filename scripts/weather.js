/**
 * Weather Module
 * Handles weather data fetching and display using OpenWeatherMap API
 * 
 * TODO: Add geolocation support for automatic city detection
 * TODO: Add weather forecast for upcoming days
 * TODO: Add unit conversion (Celsius/Fahrenheit toggle)
 */

// Configuration - Replace with your OpenWeatherMap API key
const WEATHER_CONFIG = {
    API_KEY: '18129e1a295f1091c9d94f004e4f2015', // Default website API key
    DEFAULT_CITY: 'Nashville', // Change this to your preferred default city
    UNITS: 'imperial', // 'imperial' for Fahrenheit, 'metric' for Celsius
    UPDATE_INTERVAL: 300000 // 5 minutes in milliseconds
};

// Weather icons mapping
const WEATHER_ICONS = {
    '01d': '☀️', // clear sky day
    '01n': '🌙', // clear sky night
    '02d': '⛅', // few clouds day
    '02n': '☁️', // few clouds night
    '03d': '☁️', // scattered clouds
    '03n': '☁️',
    '04d': '☁️', // broken clouds
    '04n': '☁️',
    '09d': '🌧️', // shower rain
    '09n': '🌧️',
    '10d': '🌦️', // rain day
    '10n': '🌧️', // rain night
    '11d': '⛈️', // thunderstorm
    '11n': '⛈️',
    '13d': '🌨️', // snow
    '13n': '🌨️',
    '50d': '🌫️', // mist
    '50n': '🌫️'
};

class WeatherWidget {
    constructor() {
        this.content = document.getElementById('weatherContent');
        this.lastUpdate = 0;
        this.isLoading = false;
        
        if (!this.content) {
            console.error('Weather content element not found');
            return;
        }
        
        this.init();
    }
    
    init() {
        // Check if API key is configured
        if (WEATHER_CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
            this.showError('Please configure your OpenWeatherMap API key in scripts/weather.js');
            return;
        }
        
        // Load saved unit preference
        const savedUnits = localStorage.getItem('dashboard.weather.units');
        if (savedUnits) {
            WEATHER_CONFIG.UNITS = savedUnits;
        }
        
        // Load initial weather data
        this.updateWeather();
        
        // Set up periodic updates
        setInterval(() => {
            this.updateWeather();
        }, WEATHER_CONFIG.UPDATE_INTERVAL);
    }
    
    async updateWeather() {
        // Prevent multiple simultaneous requests
        if (this.isLoading) return;
        
        // Check if enough time has passed since last update
        const now = Date.now();
        if (now - this.lastUpdate < 60000) return; // Minimum 1 minute between updates
        
        this.isLoading = true;
        this.showLoading();
        
        try {
            const weatherData = await this.fetchWeatherData(WEATHER_CONFIG.DEFAULT_CITY);
            this.displayWeather(weatherData);
            this.lastUpdate = now;
        } catch (error) {
            console.error('Weather update failed:', error);
            this.showError(this.getErrorMessage(error));
        } finally {
            this.isLoading = false;
        }
    }
    
    async fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_CONFIG.API_KEY}&units=${WEATHER_CONFIG.UNITS}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Validate response data
        if (!data.main || !data.weather || !data.weather[0]) {
            throw new Error('Invalid weather data received');
        }
        
        return data;
    }
    
    displayWeather(data) {
        const temp = Math.round(data.main.temp);
        const description = data.weather[0].description;
        const iconCode = data.weather[0].icon;
        const city = data.name;
        const icon = WEATHER_ICONS[iconCode] || '🌤️';
        const unit = WEATHER_CONFIG.UNITS === 'imperial' ? '°F' : '°C';
        
        this.content.innerHTML = `
            <div class="weather-data">
                <div class="weather-icon">${icon}</div>
                <div class="weather-temp">${temp}${unit}</div>
                <div class="weather-desc">${this.capitalizeFirst(description)}</div>
                <div class="weather-city">${city}</div>
                <button class="unit-toggle" id="unitToggle">
                    Switch to ${WEATHER_CONFIG.UNITS === 'imperial' ? 'Celsius' : 'Fahrenheit'}
                </button>
            </div>
        `;
        
        // Add event listener for unit toggle
        const unitToggle = this.content.querySelector('#unitToggle');
        if (unitToggle) {
            unitToggle.addEventListener('click', () => this.toggleUnit());
        }
    }
    
    toggleUnit() {
        WEATHER_CONFIG.UNITS = WEATHER_CONFIG.UNITS === 'imperial' ? 'metric' : 'imperial';
        localStorage.setItem('dashboard.weather.units', WEATHER_CONFIG.UNITS);
        this.updateWeather();
    }
    
    showLoading() {
        this.content.innerHTML = '<div class="weather-loading">Loading weather...</div>';
    }
    
    showError(message) {
        this.content.innerHTML = `
            <div class="weather-error">
                <strong>Weather Unavailable</strong><br>
                ${message}
            </div>
        `;
    }
    
    getErrorMessage(error) {
        if (error.message.includes('401')) {
            return 'Invalid API key. Please check your OpenWeatherMap API key.';
        } else if (error.message.includes('404')) {
            return `City "${WEATHER_CONFIG.DEFAULT_CITY}" not found.`;
        } else if (error.message.includes('429')) {
            return 'API rate limit exceeded. Please try again later.';
        } else if (error.message.includes('NetworkError') || error.message.includes('fetch')) {
            return 'Network error. Please check your internet connection.';
        } else {
            return 'Unable to load weather data. Please try again later.';
        }
    }
    
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Initialize weather widget when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new WeatherWidget();
    });
} else {
    new WeatherWidget();
}
