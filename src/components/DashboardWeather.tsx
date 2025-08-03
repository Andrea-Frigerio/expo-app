import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useWeather } from '../hooks/useWeather';
import CitySearch from './CitySearch';
import { MapPin, Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, Brain } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface DashboardWeatherProps {
  className?: string;
}

const DashboardWeather: React.FC<DashboardWeatherProps> = ({ className = '' }) => {
  const { weather, isLoading, error, getWeatherByCity } = useWeather();
  const { theme } = useTheme();
  const [showCitySearch, setShowCitySearch] = useState(false);

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    const iconColor = theme === 'dark' ? 'text-purple-400' : '';
    
    if (desc.includes('clear')) return <Sun className={`w-6 h-6 ${iconColor || 'text-yellow-400'}`} />;
    if (desc.includes('rain')) return <CloudRain className={`w-6 h-6 ${iconColor || 'text-blue-400'}`} />;
    if (desc.includes('cloud')) return <Cloud className={`w-6 h-6 ${iconColor || 'text-gray-400'}`} />;
    if (desc.includes('wind')) return <Wind className={`w-6 h-6 ${iconColor || 'text-cyan-400'}`} />;
    return <Sun className={`w-6 h-6 ${iconColor || 'text-yellow-400'}`} />;
  };

  const getWeatherMood = (description: string, temp: number) => {
    const desc = description.toLowerCase();
    if (temp < 10) return 'Cozy indoor meditation';
    if (temp > 25) return 'Stay cool and hydrated';
    if (desc.includes('rain')) return 'Perfect for rain meditation';
    if (desc.includes('clear')) return 'Great for outdoor practice';
    return 'Ideal for mindfulness';
  };

  if (isLoading) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-105 transform ${className}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
            <span className={`ml-3 ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
              Loading weather...
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-105 transform ${className}`}>
        <CardContent className="p-6">
          <div className="text-center">
            <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'} mb-3`}>
              Weather data unavailable
            </p>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowCitySearch(!showCitySearch)}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Add City
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-105 transform ${className}`}>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
            <MapPin className="w-5 h-5" />
            Weather
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'} mb-3`}>
              No weather data available
            </p>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowCitySearch(!showCitySearch)}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Add City
            </Button>
          </div>
          
          {showCitySearch && (
            <div className="mt-4">
              <CitySearch />
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-[1.02] transform p-4 max-w-xs ${className}`}>
      <CardContent className="p-0">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} flex items-center gap-2`}>
            <MapPin className="w-4 h-4" />
            Weather
          </h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowCitySearch(!showCitySearch)}
            className="text-white/70 hover:text-white p-1"
          >
            <MapPin className="w-3 h-3" />
          </Button>
        </div>
        
        <div className="space-y-3">
          {/* Compact Current Weather */}
          <div className="flex items-center gap-2">
            {getWeatherIcon(weather.current.description)}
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

          {/* Compact Weather Mood */}
          <div className="pt-2 border-t border-white/10">
            <div className="flex items-center gap-1">
              <Brain className="w-3 h-3 text-cyan-400" />
              <Badge variant="secondary" className="bg-gradient-tide text-primary-foreground text-xs px-2 py-1">
                {getWeatherMood(weather.current.description, weather.current.temp)}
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