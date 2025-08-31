# Personal Dashboard

A clean, responsive personal dashboard built with vanilla JavaScript. Features weather, todo management, quick notes, and theme switching with no external dependencies.

## Features

### 🌤️ Weather Widget
- Real-time weather data from OpenWeatherMap API
- Displays temperature, conditions, and city name
- Automatic updates every 5 minutes
- Graceful error handling for network/API issues
- Configurable default city

### ✅ Todo List
- Add, complete, and delete tasks
- Real-time task counts (total and completed)
- Persistent storage using localStorage
- Clean, accessible interface
- Keyboard shortcuts (Enter to add)

### 📝 Quick Notes
- Auto-saving textarea with 300ms debounce
- Live character counter with visual feedback
- 10,000 character limit
- Persistent storage using localStorage
- Save status indicators

### 🕐 Live Clock
- 12-hour format with AM/PM
- Updates every second
- Readable date format (Month Day, Year)

### 🌓 Theme System
- Light and dark theme support
- System preference detection
- Smooth transitions
- Persistent theme preference
- Keyboard shortcut (Ctrl/Cmd + T)

### 📱 Responsive Design
- Mobile-first approach
- Scales beautifully to desktop
- Accessible markup with ARIA labels
- Clean visual hierarchy

## Setup

### 1. Clone or Download
Download the dashboard files to your local machine.

### 2. Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key

### 3. Configure API Key

1. Open `scripts/weather.js`
2. Find the `WEATHER_CONFIG` object
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key:

```javascript
const WEATHER_CONFIG = {
    API_KEY: 'your_actual_api_key_here',
    DEFAULT_CITY: 'New York', // Change this to your city
    UNITS: 'imperial', // 'imperial' for Fahrenheit, 'metric' for Celsius
    UPDATE_INTERVAL: 300000 // 5 minutes
};
```

### 4. Customize Default City

In the same `WEATHER_CONFIG` object, change `DEFAULT_CITY` to your preferred city:

```javascript
DEFAULT_CITY: 'Los Angeles', // or any city name
```

### 5. Open Dashboard

Simply open `index.html` in your web browser. No build process or server required!

## Project Structure

```
dashboard/
├── index.html          # Main HTML file
├── styles/
│   ├── main.css        # Core styles and layout
│   └── themes.css      # Theme variables and transitions
├── scripts/
│   ├── app.js          # Main app bootstrap and clock
│   ├── weather.js      # Weather API integration
│   ├── todos.js        # Todo CRUD operations
│   └── notes.js        # Notes with autosave
└── README.md           # This file
```

## localStorage Keys

The dashboard uses these localStorage keys for data persistence:

- `dashboard.theme` - Theme preference (light/dark)
- `dashboard.todos` - Todo list data
- `dashboard.notes` - Notes content

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

Requires modern browser support for:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- localStorage API
- Fetch API

## Troubleshooting

### Weather Not Loading
1. Check that your API key is correctly configured
2. Verify your internet connection
3. Check browser console for error messages
4. Ensure the city name is spelled correctly

### Data Not Saving
1. Check if localStorage is enabled in your browser
2. Try clearing browser cache and reloading
3. Check browser console for storage errors

### Theme Not Working
1. Ensure JavaScript is enabled
2. Check browser console for errors
3. Try refreshing the page

## Future Improvements

### Weather Widget
- [ ] Add geolocation for automatic city detection
- [ ] Weather forecast for upcoming days
- [ ] Unit conversion toggle (Celsius/Fahrenheit)
- [ ] Multiple city support

### Todo List
- [ ] Drag and drop reordering
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Search and filtering
- [ ] Bulk operations

### Quick Notes
- [ ] Markdown support for rich text
- [ ] Multiple notes with titles
- [ ] Note export functionality
- [ ] Search within notes

### General Features
- [ ] Keyboard shortcuts for common actions
- [ ] Offline support with service worker
- [ ] Data export/import functionality
- [ ] Customizable widget layouts
- [ ] Widget resizing and positioning
- [ ] More theme options

## Contributing

This is a learning project, but suggestions and improvements are welcome! The code is well-commented and modular for easy understanding and modification.

## License

This project is open source and available under the MIT License.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons using Unicode emoji characters
- Built with vanilla JavaScript, HTML5, and CSS3
