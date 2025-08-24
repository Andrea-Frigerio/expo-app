import React, { useState, useMemo } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useWeather } from '../hooks/useWeather';
import CitySearch from './CitySearch';
import { MapPin, Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, Brain } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { weatherService } from '../services/weatherService';

interface DashboardWeatherProps {
  className?: string;
}

const DashboardWeather: React.FC<DashboardWeatherProps> = ({ className = '' }) => {
  const { weather, isLoading, error, getWeatherByCity } = useWeather({ autoFetch: true });
  const { theme } = useTheme();
  const [showCitySearch, setShowCitySearch] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  // Memoize weather icon to prevent unnecessary re-renders
  const weatherIcon = useMemo(() => {
    if (!weather) return <Sun className={`w-6 h-6 ${theme === 'dark' ? 'text-purple-400' : 'text-yellow-400'}`} />;
    
    const desc = weather.current.description.toLowerCase();
    const iconColor = theme === 'dark' ? 'text-purple-400' : '';
    
    if (desc.includes('clear')) return <Sun className={`w-6 h-6 ${iconColor || 'text-yellow-400'}`} />;
    if (desc.includes('rain')) return <CloudRain className={`w-6 h-6 ${iconColor || 'text-blue-400'}`} />;
    if (desc.includes('cloud')) return <Cloud className={`w-6 h-6 ${iconColor || 'text-gray-400'}`} />;
    if (desc.includes('wind')) return <Wind className={`w-6 h-6 ${iconColor || 'text-cyan-400'}`} />;
    return <Sun className={`w-6 h-6 ${iconColor || 'text-yellow-400'}`} />;
  }, [weather, theme]);

  // Memoize weather mood to prevent unnecessary re-renders
  const weatherMood = useMemo(() => {
    if (!weather) return 'Weather data loading...';
    
    const desc = weather.current.description.toLowerCase();
    const temp = weather.current.temp;
    
    if (temp < 10) return 'Cozy indoor meditation';
    if (temp > 25) return 'Stay cool and hydrated';
    if (desc.includes('rain')) return 'Perfect for rain meditation';
    if (desc.includes('clear')) return 'Great for outdoor practice';
    return 'Ideal for mindfulness';
  }, [weather]);

  if (isLoading) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
        <CardContent className="p-0 flex flex-col h-full">
          <div className="flex items-center justify-center py-8 flex-1">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-400"></div>
            <span className={`ml-3 text-sm ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
              Loading weather...
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !weather) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
        <CardContent className="p-0 flex flex-col h-full">
          {/* Compact Header */}
          <div className="flex items-center justify-between mb-3">
            <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} flex items-center gap-2`}>
              <MapPin className="w-4 h-4 text-cyan-400" />
              Weather
            </h2>
            <div className="flex gap-1">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowDebug(!showDebug)}
                className="text-white/70 hover:text-white p-1 text-xs"
                title="Debug Info"
              >
                🐛
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowCitySearch(!showCitySearch)}
                className="text-white/70 hover:text-white p-1"
              >
                <MapPin className="w-3 h-3 text-cyan-400" />
              </Button>
            </div>
          </div>
          
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="text-center py-4 flex-1 flex items-center justify-center">
              <div>
                <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'} mb-3`}>
                  Weather data unavailable
                </p>
                
                {/* Debug Information */}
                {showDebug && (
                  <div className="mb-4 p-3 bg-black/20 rounded border border-white/10 text-left">
                    <h4 className={`text-xs font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-2`}>Debug Info:</h4>
                    <div className="text-xs space-y-1">
                      <p><strong>Platform:</strong> {navigator.platform}</p>
                      <p><strong>User Agent:</strong> {navigator.userAgent.substring(0, 50)}...</p>
                      <p><strong>Online:</strong> {navigator.onLine ? 'Yes' : 'No'}</p>
                      <p><strong>Geolocation:</strong> {navigator.geolocation ? 'Supported' : 'Not Supported'}</p>
                      <p><strong>Error:</strong> {error || 'Unknown error'}</p>
                    </div>
                  </div>
                )}
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowCitySearch(!showCitySearch)}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <MapPin className="w-4 h-4 mr-2 text-cyan-400" />
                  Add City
                </Button>
              </div>
            </div>
            
            {showCitySearch && (
              <div className="pt-3 border-t border-white/10">
                <CitySearch onCitySelect={getWeatherByCity} />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
      <CardContent className="p-0 flex flex-col h-full">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} flex items-center gap-2`}>
            <MapPin className="w-4 h-4 text-cyan-400" />
            Weather
          </h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowCitySearch(!showCitySearch)}
            className="text-white/70 hover:text-white p-1"
          >
            <MapPin className="w-3 h-3 text-cyan-400" />
          </Button>
        </div>
        
        <div className="space-y-3 flex-1 flex flex-col">
          {/* Compact Current Weather */}
          <div className="flex items-center gap-2">
            {weatherIcon}
            <div className="flex-1">
              <p className={`text-xl font-bold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                {weather.current.temp}°C
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-black/70' : 'text-white/70'} truncate`}>
                {weather.location.name}
              </p>
            </div>
            <div className="text-right text-xs">
              <p className={`${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                {weather.current.description}
              </p>
              <p className={`${theme === 'dark' ? 'text-black/50' : 'text-white/50'}`}>
                {weather.current.feels_like}°C
              </p>
            </div>
          </div>

          {/* Compact Weather Details */}
          <div className="flex justify-between text-xs">
            <div className="flex items-center gap-1">
              <Droplets className="w-3 h-3 text-blue-400" />
              <span className={`${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                {weather.current.humidity}%
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Wind className="w-3 h-3 text-cyan-400" />
              <span className={`${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                {weather.current.wind_speed} km/h
              </span>
            </div>
          </div>

          {/* Weather Activity Advice */}
          <div className={`bg-white/5 rounded-lg p-2 transition-all duration-200`}>
            <div className="flex items-center justify-between mb-1">
              <span className={`text-xs font-medium ${theme === 'dark' ? 'text-black/90' : 'text-white/90'}`}>
                Activity
              </span>
              <Badge 
                variant="secondary" 
                className={`text-xs px-2 py-1 transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'bg-cyan-400/20 text-black hover:bg-cyan-400 hover:text-black' 
                    : 'bg-purple-500/20 text-white hover:bg-purple-500 hover:text-white'
                }`}
              >
                {weatherService.getActivityRecommendations(
                  weather.current.temp, 
                  weather.current.description, 
                  weather.current.wind_speed
                ).type === 'indoor' ? '🏠 Indoor' : 
                 weatherService.getActivityRecommendations(
                   weather.current.temp, 
                   weather.current.description, 
                   weather.current.wind_speed
                 ).type === 'outdoor' ? '🌞 Outdoor' : '🌤️ Mixed'}
              </Badge>
            </div>
            <p className={`text-xs ${theme === 'dark' ? 'text-black/80' : 'text-white/80'} line-clamp-2`}>
              {weatherService.getActivityRecommendations(
                weather.current.temp, 
                weather.current.description, 
                weather.current.wind_speed
              ).advice}
            </p>
          </div>

          {/* Compact Weather Mood */}
          <div className="pt-2 border-t border-white/10 mt-auto">
            <div className="flex items-center gap-1">
              <Brain className="w-3 h-3 text-cyan-400" />
              <Badge variant="secondary" className="bg-gradient-tide text-primary-foreground text-xs px-2 py-1">
                {weatherMood}
              </Badge>
            </div>
          </div>

          {/* Expandable City Search */}
          {showCitySearch && (
            <div className="pt-3 border-t border-white/10">
              <CitySearch onCitySelect={getWeatherByCity} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardWeather; 