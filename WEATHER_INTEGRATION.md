# 🌊 Weather Integration for MindTide

A beautiful weather service integration that connects nature's rhythm with mindfulness practices.

## 🚀 Quick Setup

### 1. Get Your API Key
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key (1,000 free calls per day)
4. Copy the API key

### 2. Configure Environment Variables
Create a `.env` file in your project root:

```bash
# Copy the example file
cp env.example .env

# No API key needed! MET Norway API is completely free
# The .env file is optional for customizing default location
```

### 3. Test the Integration
1. Start your development server: `npm run dev`
2. Navigate to: `http://localhost:5173/weather-demo`
3. Allow location access when prompted
4. See the weather widget in action!

## 🎯 Features

### ✅ What's Included
- **Real-time weather data** from MET Norway API (free, no API key required)
- **Automatic location detection** using browser geolocation
- **City search functionality** for any location worldwide
- **Beautiful UI** that matches your ocean theme
- **Weather mood descriptions** for mindfulness practices
- **5-day forecast** with detailed weather information
- **Smart notifications** with weather-based recommendations
- **Indoor/outdoor activity suggestions** based on weather conditions
- **Clothing recommendations** for optimal comfort
- **Meditation session recommendations** tailored to weather
- **Responsive design** that works on all devices
- **Error handling** with retry functionality
- **Loading states** with smooth animations

### 🌊 Ocean Theme Integration
- Weather conditions affect meditation suggestions
- Wind data for energy clearing practices
- Humidity for breath awareness
- Sunrise/sunset for timing meditation sessions
- Weather mood descriptions for mindfulness

## 📁 File Structure

```
src/
├── services/
│   └── weatherService.ts          # Weather API service with smart recommendations
├── hooks/
│   └── useWeather.ts              # React hook for weather data
├── components/
│   ├── WeatherWidget.tsx          # Beautiful weather widget with smart features
│   └── WeatherNotifications.tsx   # Smart notifications and status components
└── pages/
    └── WeatherDemo.tsx            # Demo page showcasing all features
```

## 🔧 Usage Examples

### Basic Weather Widget
```tsx
import { WeatherWidget } from './components/WeatherWidget';

function MyComponent() {
  return (
    <div>
      <WeatherWidget />
    </div>
  );
}
```

### With Forecast
```tsx
<WeatherWidget showForecast={true} />
```

### Smart Notifications
```tsx
import { WeatherNotifications, WeatherStatus } from './components/WeatherNotifications';

// Add to any page
<WeatherNotifications />

// Quick status for dashboard
<WeatherStatus />
```

### Using the Hook
```tsx
import { useWeather } from './hooks/useWeather';

function MyComponent() {
  const { weather, isLoading, error } = useWeather();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h2>Current Weather: {weather?.current.temp}°C</h2>
      <p>{weather?.current.description}</p>
    </div>
  );
}
```

### Custom Location
```tsx
const { weather } = useWeather({ 
  lat: 40.7128, 
  lon: -74.0060 
});
```

### City Search
```tsx
const { weather, getWeatherByCity } = useWeather({ 
  city: 'London' 
});

// Or search dynamically
await getWeatherByCity('Tokyo');
```

## 🌤️ Smart Weather System

### Weather Mood System
The weather service includes mindfulness suggestions based on weather conditions:

- **Clear Sky**: Perfect for outdoor meditation and sun salutations
- **Rain**: Gentle rain sounds for deep relaxation
- **Clouds**: Soft diffused light for introspection
- **Wind**: Energy clearing and mental clarity
- **Storm**: Powerful weather for energy cleansing
- **Snow**: Peaceful conditions for quiet reflection

### Smart Recommendations
The system provides intelligent recommendations based on weather conditions:

#### Indoor/Outdoor Suggestions
- **Cold weather (< 10°C)**: Stay inside for cozy indoor practices
- **Rainy weather**: Perfect for indoor rain sound meditation
- **Windy conditions (> 20 km/h)**: Indoor energy clearing sessions
- **Perfect weather (15-25°C, clear)**: Go outside for nature connection
- **Hot weather (> 30°C)**: Stay cool with indoor practices

#### Clothing Recommendations
- **Cold weather**: Warm layers, thermal clothing, accessories
- **Cool weather**: Light jackets, comfortable layers
- **Warm weather**: Light, breathable fabrics
- **Hot weather**: Loose clothing, hydration accessories

#### Meditation Session Types
- **Cold weather**: Warm & Cozy Meditation (15-20 min)
- **Clear & warm**: Sun Energy Meditation (20-30 min)
- **Rainy weather**: Rain Sound Meditation (25-35 min)
- **High humidity**: Breath Awareness Meditation (15-20 min)
- **General**: Balanced Mindfulness (20 min)

## 🔒 API Key Security

### ✅ Best Practices
1. **Never commit API keys** to version control
2. **Use environment variables** (already configured)
3. **Add .env to .gitignore** (already done)
4. **Use VITE_ prefix** for client-side variables
5. **Monitor API usage** to stay within free limits

### 🛡️ Security Features
- API key validation on service initialization
- Error handling for missing/invalid keys
- Graceful fallbacks for API failures
- Rate limiting through React Query caching

## 🎨 Customization

### Styling
The weather widget uses your existing UI components and theme:
- Matches ocean background colors
- Uses backdrop blur effects
- Responsive design
- Smooth animations with Framer Motion

### Adding Weather to Other Pages
```tsx
// Add to Dashboard
import { WeatherWidget } from '../components/WeatherWidget';

// Add to any page
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <WeatherWidget />
  <OtherContent />
</div>
```

### Custom Weather Moods
Edit `weatherService.ts` to add custom weather descriptions:

```typescript
getWeatherMood(description: string): string {
  const weatherMoods: { [key: string]: string } = {
    'clear sky': 'Your custom description here',
    // Add more weather conditions
  };
  
  return weatherMoods[description.toLowerCase()] || 'Default description';
}
```

## 🚨 Troubleshooting

### Common Issues

**"Unable to load weather data"**
- Check your internet connection
- MET Norway API is free and doesn't require an API key
- Check MET Norway service status

**Location not working**
- Allow location access in browser
- Check browser geolocation settings
- Falls back to default location in `.env`

**Weather icons not loading**
- Check internet connection
- Icons are served from OpenWeatherMap CDN
- Should work automatically

## 📊 API Limits & Costs

### MET Norway API (Free)
- **Unlimited calls**
- **Current weather data**
- **5-day forecast**
- **Weather icons**
- **Global coverage**

### Usage Optimization
- React Query caches data for 5 minutes
- Automatic retry on failures
- Graceful error handling
- Location detection reduces API calls

## 🔮 Future Enhancements

### Possible Additions
- **Air quality data** for breathing exercises
- **UV index** for outdoor meditation timing
- **Moon phase** for lunar meditation practices
- **Weather-based sound effects** integration
- **Meditation session recommendations** based on weather
- **Seasonal mindfulness practices**

### Integration Ideas
- Adjust ocean wave sounds based on wind speed
- Change meditation background based on weather
- Suggest outdoor vs indoor meditation
- Create weather-based meditation playlists

## 📞 Support

If you need help with the weather integration:

1. Check the troubleshooting section above
2. MET Norway API is free and doesn't require an API key
3. Test with the demo page at `/weather-demo`
4. Check browser console for detailed error messages

---

**Happy coding! 🌊✨** 