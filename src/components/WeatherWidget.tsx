import React, { useState } from 'react';
import { useWeather } from '../hooks/useWeather';
import { weatherService } from '../services/weatherService';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Loader2, MapPin, RefreshCw, Search, Thermometer, Droplets, Wind, Sunrise, Sunset, Home, Sun, Cloud, Umbrella, Snowflake, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WeatherWidgetProps {
  className?: string;
  showForecast?: boolean;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ 
  className = '', 
  showForecast = false 
}) => {
  const [searchCity, setSearchCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [debugMode, setDebugMode] = useState(false);
  
  const { 
    weather, 
    isLoading, 
    error, 
    refetch, 
    getWeatherByCity 
  } = useWeather();

  const handleCitySearch = async () => {
    if (!searchCity.trim()) return;
    
    setIsSearching(true);
    try {
      await getWeatherByCity(searchCity.trim());
      setSearchCity('');
    } catch (error) {
      console.error('Failed to search city:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCitySearch();
    }
  };

  const getWeatherMood = (description: string) => {
    return weatherService.getWeatherMood(description);
  };

  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'indoor': return <Home className="w-4 h-4" />;
      case 'outdoor': return <Sun className="w-4 h-4" />;
      case 'mixed': return <Cloud className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain') || desc.includes('storm')) return <Umbrella className="w-4 h-4" />;
    if (desc.includes('snow')) return <Snowflake className="w-4 h-4" />;
    if (desc.includes('clear') || desc.includes('sun')) return <Sun className="w-4 h-4" />;
    if (desc.includes('cloud')) return <Cloud className="w-4 h-4" />;
    return <Cloud className="w-4 h-4" />;
  };

  if (error) {
    return (
      <Card className={`bg-white/10 backdrop-blur-md border-white/20 ${className}`}>
        <CardContent className="p-6">
          <div className="text-center text-red-200">
            <p className="text-sm font-medium mb-2">Unable to load weather data</p>
            <p className="text-xs text-red-300 mb-4">{error}</p>
            
            {/* Debug Mode Toggle */}
            <div className="mb-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setDebugMode(!debugMode)}
                className="border-white/20 text-white hover:bg-white/10 mb-2"
              >
                {debugMode ? 'Hide' : 'Show'} Debug Info
              </Button>
              
              {debugMode && (
                <div className="text-left text-xs bg-black/20 p-3 rounded border border-white/10">
                  <p><strong>Error:</strong> {error}</p>
                  <p><strong>User Agent:</strong> {navigator.userAgent}</p>
                  <p><strong>Platform:</strong> {navigator.platform}</p>
                  <p><strong>Online:</strong> {navigator.onLine ? 'Yes' : 'No'}</p>
                  <p><strong>Geolocation:</strong> {navigator.geolocation ? 'Supported' : 'Not Supported'}</p>
                </div>
              )}
            </div>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => refetch()}
              className="border-white/20 text-white hover:bg-white/10"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Bar */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Search city..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              onKeyPress={handleKeyPress}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
            <Button
              onClick={handleCitySearch}
              disabled={isSearching || !searchCity.trim()}
              className="bg-white/20 hover:bg-white/30 text-white border-white/20"
            >
              {isSearching ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Weather Display */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-white/60" />
                  <span className="ml-3 text-white/60">Loading weather...</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : weather ? (
          <motion.div
            key="weather"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/80" />
                    <CardTitle className="text-white text-lg">
                      {weather.location.name}, {weather.location.country}
                    </CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => refetch()}
                    className="text-white/80 hover:text-white hover:bg-white/10"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Current Weather */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={weatherService.getWeatherIconUrl(weather.current.icon)}
                      alt={weather.current.description}
                      className="w-16 h-16"
                    />
                    <div>
                      <div className="text-3xl font-bold text-white">
                        {weather.current.temp}°C
                      </div>
                      <div className="text-white/80 capitalize">
                        {weather.current.description}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-white/60">Feels like</div>
                    <div className="text-lg text-white">
                      {weather.current.feels_like}°C
                    </div>
                  </div>
                </div>

                                 {/* Weather Mood */}
                 <div className="bg-white/5 rounded-lg p-3">
                   <p className="text-white/90 text-sm italic">
                     {getWeatherMood(weather.current.description)}
                   </p>
                 </div>

                 {/* Smart Recommendations */}
                 {weather && (
                   <div className="space-y-4">
                     {/* Activity Recommendations */}
                     {(() => {
                       const recommendations = weatherService.getActivityRecommendations(
                         weather.current.temp,
                         weather.current.description,
                         weather.current.wind_speed
                       );
                       return (
                         <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-4 border border-white/10">
                           <div className="flex items-center gap-2 mb-3">
                             <span className="text-2xl">{recommendations.icon}</span>
                             <h3 className="text-white font-medium">Smart Recommendations</h3>
                           </div>
                           <p className="text-white/90 text-sm mb-3">{recommendations.advice}</p>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                             {recommendations.activities.slice(0, 4).map((activity, index) => (
                               <div key={index} className="flex items-center gap-2 text-white/80 text-xs">
                                 {getActivityIcon(recommendations.type)}
                                 <span>{activity}</span>
                               </div>
                             ))}
                           </div>
                         </div>
                       );
                     })()}

                     {/* Clothing Advice */}
                     {(() => {
                       const clothing = weatherService.getClothingAdvice(
                         weather.current.temp,
                         weather.current.description
                       );
                       return (
                         <div className="bg-gradient-to-r from-green-500/10 to-teal-500/10 rounded-lg p-4 border border-white/10">
                           <div className="flex items-center gap-2 mb-3">
                             <Thermometer className="w-5 h-5 text-white/80" />
                             <h3 className="text-white font-medium">Dress for Success</h3>
                           </div>
                           <p className="text-white/90 text-sm mb-3">{clothing.advice}</p>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                             <div>
                               <h4 className="text-white/80 text-xs font-medium mb-1">Layers:</h4>
                               {clothing.layers.slice(0, 3).map((layer, index) => (
                                 <div key={index} className="text-white/60 text-xs">• {layer}</div>
                               ))}
                             </div>
                             <div>
                               <h4 className="text-white/80 text-xs font-medium mb-1">Accessories:</h4>
                               {clothing.accessories.slice(0, 3).map((accessory, index) => (
                                 <div key={index} className="text-white/60 text-xs">• {accessory}</div>
                               ))}
                             </div>
                           </div>
                         </div>
                       );
                     })()}

                     {/* Meditation Session */}
                     {(() => {
                       const meditation = weatherService.getMeditationRecommendations(
                         weather.current.temp,
                         weather.current.description,
                         weather.current.humidity
                       );
                       return (
                         <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-white/10">
                           <div className="flex items-center gap-2 mb-3">
                             <Activity className="w-5 h-5 text-white/80" />
                             <h3 className="text-white font-medium">Recommended Session</h3>
                           </div>
                           <div className="space-y-2">
                             <div className="flex justify-between items-center">
                               <span className="text-white/90 text-sm font-medium">{meditation.sessionType}</span>
                               <span className="text-white/60 text-xs">{meditation.duration}</span>
                             </div>
                             <p className="text-white/80 text-xs">Focus: {meditation.focus}</p>
                             <div className="grid grid-cols-2 gap-1">
                               {meditation.benefits.slice(0, 4).map((benefit, index) => (
                                 <div key={index} className="text-white/60 text-xs">• {benefit}</div>
                               ))}
                             </div>
                           </div>
                         </div>
                       );
                     })()}
                   </div>
                 )}

                {/* Weather Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-white/80">
                    <Thermometer className="w-4 h-4" />
                    <span className="text-sm">Humidity: {weather.current.humidity}%</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-white/80">
                    <Droplets className="w-4 h-4" />
                    <span className="text-sm">Pressure: {weather.current.pressure}hPa</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-white/80">
                    <Wind className="w-4 h-4" />
                    <span className="text-sm">
                      Wind: {weather.current.wind_speed} km/h {getWindDirection(weather.current.wind_direction)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-white/80">
                    <Sunrise className="w-4 h-4" />
                    <span className="text-sm">Sunrise: {weather.current.sunrise}</span>
                  </div>
                </div>

                {/* Sunrise/Sunset */}
                <div className="flex items-center justify-between text-white/80 text-sm">
                  <div className="flex items-center gap-1">
                    <Sunrise className="w-4 h-4" />
                    <span>Sunrise: {weather.current.sunrise}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Sunset className="w-4 h-4" />
                    <span>Sunset: {weather.current.sunset}</span>
                  </div>
                </div>

                {/* Forecast */}
                {showForecast && weather.forecast && (
                  <div className="space-y-3">
                    <h4 className="text-white font-medium">5-Day Forecast</h4>
                    <div className="grid grid-cols-5 gap-2">
                      {weather.forecast.map((day, index) => (
                        <div
                          key={index}
                          className="bg-white/5 rounded-lg p-2 text-center"
                        >
                          <div className="text-xs text-white/60 mb-1">
                            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                          </div>
                          <img
                            src={weatherService.getWeatherIconUrl(day.icon)}
                            alt={day.description}
                            className="w-8 h-8 mx-auto mb-1"
                          />
                          <div className="text-xs text-white">
                            {day.temp_max}° / {day.temp_min}°
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}; 