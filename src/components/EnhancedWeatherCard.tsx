import React, { useState, useEffect, useCallback } from 'react';
import { useWeather } from '../hooks/useWeather';
import { weatherService } from '../services/weatherService';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Loader2, 
  MapPin, 
  RefreshCw, 
  Search, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sunrise, 
  Sunset, 
  Home, 
  Sun, 
  Cloud, 
  Umbrella, 
  Snowflake, 
  Activity, 
  X,
  Navigation,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

interface EnhancedWeatherCardProps {
  className?: string;
  showForecast?: boolean;
}

export const EnhancedWeatherCard: React.FC<EnhancedWeatherCardProps> = ({ 
  className = '', 
  showForecast = false 
}) => {
  const { theme } = useTheme();
  const [searchCity, setSearchCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshTime, setLastRefreshTime] = useState<Date | null>(null);
  
  const { 
    weather, 
    isLoading, 
    error, 
    refetch, 
    getWeatherByCity,
    getWeatherByLocation,
    forceGPSRefresh
  } = useWeather({ autoFetch: true });

  // Available cities for search (curated list)
  const availableCities = [
    'Oslo', 'London', 'New York', 'Tokyo', 'Sydney', 'Amsterdam', 'Paris', 'Berlin',
    'Rome', 'Madrid', 'Barcelona', 'Vienna', 'Prague', 'Budapest', 'Warsaw',
    'Stockholm', 'Copenhagen', 'Helsinki', 'Reykjavik', 'Dublin', 'Edinburgh',
    'Malden', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Tilburg'
  ];

  // User-initiated weather refresh (respects 60-minute cache)
  const handleRefreshWeather = useCallback(async () => {
    setIsRefreshing(true);
    try {
      console.log('User requested weather refresh (bypassing 60-minute cache)');
      
      // Clear cache to force fresh data fetch
      localStorage.removeItem('mindtide-weather-data');
      localStorage.removeItem('mindtide-weather-last-fetch');
      
      // If we have weather data and it's from current location (no selected city), refresh GPS
      if (weather && !selectedCities.length) {
        console.log('Refreshing current location weather with fresh GPS...');
        try {
          // Use the enhanced GPS refresh method
          const freshLocation = await forceGPSRefresh();
          await getWeatherByLocation(freshLocation.lat, freshLocation.lon);
          setLastRefreshTime(new Date());
        } catch (gpsError) {
          console.error('GPS refresh failed:', gpsError);
          // Fallback to regular refetch
          refetch();
          setLastRefreshTime(new Date());
        }
      } else {
        // Regular refetch for city-based weather
        refetch();
        setLastRefreshTime(new Date());
      }
    } catch (error) {
      console.error('Weather refresh failed:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [weather, selectedCities, getWeatherByLocation, refetch, forceGPSRefresh]);

  // Initial weather fetch on mount (respects 60-minute cache)
  useEffect(() => {
    // Only fetch if we don't have weather data yet
    if (!weather) {
      console.log('Initial weather fetch (respects 60-minute cache)');
      // The useWeather hook will handle caching automatically
    }
  }, [weather]);

  // City search functionality
  const handleCitySearch = async () => {
    if (!searchCity.trim()) return;
    
    setIsSearching(true);
    try {
      await getWeatherByCity(searchCity.trim());
      setSearchCity('');
      setShowSearchResults(false);
      setSearchSuggestions([]);
      setIsSearchMode(false); // Exit search mode
    } catch (error) {
      console.error('Failed to search city:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleCityInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchCity(value);
    
    if (value.trim() === '') {
      setSearchSuggestions([]);
      setShowSearchResults(false);
      return;
    }

    const filtered = availableCities.filter(city =>
      city.toLowerCase().includes(value.toLowerCase())
    );
    setSearchSuggestions(filtered.slice(0, 5));
    setShowSearchResults(filtered.length > 0);
  };

  const handleCitySelect = async (city: string) => {
    if (!selectedCities.includes(city)) {
      setSelectedCities(prev => [...prev, city]);
      
      try {
        await getWeatherByCity(city);
        setSearchCity('');
        setShowSearchResults(false);
        setSearchSuggestions([]);
        setIsSearchMode(false); // Exit search mode
      } catch (error) {
        console.error('Failed to get weather for city:', error);
      }
    }
  };

  const removeCity = (cityToRemove: string) => {
    setSelectedCities(prev => prev.filter(city => city !== cityToRemove));
  };

  const toggleSearchMode = () => {
    setIsSearchMode(!isSearchMode);
    if (!isSearchMode) {
      // Entering search mode
      setSearchCity('');
      setShowSearchResults(false);
      setSearchSuggestions([]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (searchSuggestions.length > 0) {
        handleCitySelect(searchSuggestions[0]);
      } else {
        handleCitySearch();
      }
    }
  };

  // Utility functions
  const getWeatherMood = (description: string) => {
    return weatherService.getWeatherMood(description);
  };

  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain') || desc.includes('storm')) return <Umbrella className="w-4 h-4" />;
    if (desc.includes('snow')) return <Snowflake className="w-4 h-4" />;
    if (desc.includes('clear') || desc.includes('sun')) return <Sun className="w-4 h-4" />;
    if (desc.includes('cloud')) return <Cloud className="w-4 h-4" />;
    return <Cloud className="w-4 h-4" />;
  };

  // Error state
  if (error) {
    return (
      <Card className={`bg-white/10 backdrop-blur-md border-white/20 ${className}`}>
        <CardContent className="p-6">
          <div className="text-center text-red-200">
            <p className="text-sm font-medium mb-2">Unable to load weather data</p>
            <p className="text-xs text-red-300 mb-4">{error}</p>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefreshWeather}
              className={`border-white/20 hover:bg-white/10 ${
                theme === 'dark' ? 'text-black' : 'text-white'
              }`}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Retry'}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Dynamic Weather/Search Card - Transforms between modes */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20 h-[400px] flex flex-col">
        <CardContent className="p-4 flex flex-col h-full">
          {/* Header with Search Toggle and Refresh */}
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-medium flex items-center gap-2 transition-opacity duration-200 ${
              theme === 'dark' ? 'text-black' : 'text-white'
            } ${isRefreshing && !isSearchMode ? 'opacity-75' : 'opacity-100'}`}>
              {isSearchMode ? (
                <>
                  <Search className="w-4 h-4 text-cyan-400" />
                  Search Cities
                </>
              ) : (
                <>
                  <Globe className={`w-4 h-4 text-cyan-400 transition-transform duration-200 ${
                    isRefreshing ? 'animate-pulse' : ''
                  }`} />
                  Weather
                </>
              )}
            </h3>
            <div className="flex items-center gap-2">
              {!isSearchMode && (
                <Button
                  onClick={handleRefreshWeather}
                  variant="ghost"
                  size="sm"
                  className="text-white/80 hover:text-white hover:bg-white/10"
                  disabled={isRefreshing}
                  title="Refresh Weather"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </Button>
              )}
              <Button
                onClick={toggleSearchMode}
                variant="ghost"
                size="sm"
                className="text-white/80 hover:text-white hover:bg-white/10"
              >
                {isSearchMode ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Last Refresh Time & Cache Status */}
          {lastRefreshTime && !isSearchMode && (
            <div className={`text-xs mb-3 text-center transition-opacity duration-200 ${
              theme === 'dark' ? 'text-black/50' : 'text-white/50'
            } ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
              Last updated: {lastRefreshTime.toLocaleTimeString()}
              {isRefreshing && (
                <span className="ml-2 text-cyan-400">• Updating...</span>
              )}
              {!isRefreshing && (
                <span className={`ml-2 transition-colors duration-200 ${
                  theme === 'dark' ? 'text-black/40' : 'text-white/40'
                }`}>
                  • 60-min cache
                </span>
              )}
            </div>
          )}

          {/* Content Area - Switches between Weather and Search */}
          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              {isSearchMode ? (
                // SEARCH MODE - Entire card becomes search container
                <motion.div
                  key="search"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col"
                >
                  {/* Search Input */}
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-4 h-4" />
                    <Input
                      placeholder="Search for a city..."
                      value={searchCity}
                      onChange={handleCityInputChange}
                      onKeyPress={handleKeyPress}
                      className={`pl-10 pr-4 py-2 bg-white/10 backdrop-blur-sm border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 transition-all duration-200 ${
                        theme === 'dark' ? 'text-black' : 'text-white'
                      }`}
                      autoFocus
                    />
                    {searchCity && (
                      <button
                        onClick={() => {
                          setSearchCity('');
                          setShowSearchResults(false);
                          setSearchSuggestions([]);
                        }}
                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors ${
                          theme === 'dark' ? 'text-gray-600 hover:text-black' : 'text-gray-400 hover:text-white'
                        }`}
                        title="Clear search"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Search Results or Popular Cities */}
                  <div className="flex-1">
                    {showSearchResults ? (
                      // Search Results
                      <div className="h-full flex flex-col">
                        <div className={`text-xs mb-3 transition-colors duration-200 ${
                          theme === 'dark' ? 'text-black/60' : 'text-white/60'
                        }`}>
                          Found {searchSuggestions.length} city{searchSuggestions.length !== 1 ? 'ies' : ''}
                        </div>
                        <div className="flex-1 space-y-2 overflow-y-auto">
                          {searchSuggestions.map((city) => (
                            <button
                              key={city}
                              onClick={() => handleCitySelect(city)}
                              className={`w-full text-left px-3 py-2 hover:bg-white/10 rounded-md flex items-center gap-2 transition-colors ${
                                theme === 'dark' ? 'text-black' : 'text-white'
                              }`}
                            >
                              <MapPin className="w-4 h-4 text-cyan-400" />
                              {city}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      // Popular Cities (when not searching)
                      <div className="h-full flex flex-col">
                        <div className={`text-xs mb-3 transition-colors duration-200 ${
                          theme === 'dark' ? 'text-black/60' : 'text-white/60'
                        }`}>Popular cities:</div>
                        <div className="flex-1 flex flex-wrap gap-2 content-start">
                          {['Oslo', 'London', 'New York', 'Tokyo', 'Sydney', 'Malden'].map((city) => (
                            <Button
                              key={city}
                              variant="outline"
                              size="sm"
                              onClick={() => handleCitySelect(city)}
                              className={`bg-white/10 border-white/20 hover:bg-white/20 transition-all duration-200 hover:scale-105 ${
                                theme === 'dark' ? 'text-black' : 'text-white'
                              }`}
                            >
                              {city}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                // WEATHER MODE - Show current weather
                <motion.div
                  key="weather"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col relative"
                >
                  {weather ? (
                    <>
                      {/* Current Weather Display */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <img
                              src={weatherService.getWeatherIconUrl(weather.current.icon)}
                              alt={weather.current.description}
                              className={`w-16 h-16 transition-opacity duration-200 ${
                                isRefreshing ? 'opacity-50' : 'opacity-100'
                              }`}
                            />
                            {isRefreshing && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <RefreshCw className="w-6 h-6 text-cyan-400 animate-spin" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className={`text-3xl font-bold transition-opacity duration-200 ${
                              theme === 'dark' ? 'text-black' : 'text-white'
                            } ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
                              {weather.current.temp}°C
                            </div>
                            <div className={`capitalize transition-opacity duration-200 ${
                              theme === 'dark' ? 'text-black/80' : 'text-white/80'
                            } ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
                              {weather.current.description}
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className={`text-sm transition-opacity duration-200 ${
                            theme === 'dark' ? 'text-black/60' : 'text-white/60'
                          }`}>Feels like</div>
                          <div className={`text-lg transition-opacity duration-200 ${
                            theme === 'dark' ? 'text-black' : 'text-white'
                          } ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
                            {weather.current.feels_like}°C
                          </div>
                        </div>
                      </div>

                      {/* Location Info */}
                      <div className="flex items-center gap-2 mb-4">
                        <MapPin className={`w-4 h-4 transition-colors duration-200 ${
                          theme === 'dark' ? 'text-black/80' : 'text-white/80'
                        }`} />
                        <span className={`transition-opacity duration-200 ${
                          theme === 'dark' ? 'text-black/80' : 'text-white/80'
                        } ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
                          {weather.location.name}, {weather.location.country}
                        </span>
                        {!selectedCities.length && (
                          <Badge variant="outline" className={`ml-2 text-xs border-cyan-400/30 text-cyan-300 transition-opacity duration-200 ${
                            isRefreshing ? 'opacity-50' : 'opacity-100'
                          }`}>
                            <Navigation className="w-3 h-3 mr-1" />
                            Current Location
                          </Badge>
                        )}
                      </div>

                      {/* Weather Mood */}
                      <div className={`bg-white/5 rounded-lg p-3 mb-4 transition-opacity duration-200 ${
                        isRefreshing ? 'opacity-50' : 'opacity-100'
                      }`}>
                        <p className={`text-sm italic transition-colors duration-200 ${
                          theme === 'dark' ? 'text-black/90' : 'text-white/90'
                        }`}>
                          {getWeatherMood(weather.current.description)}
                        </p>
                      </div>

                      {/* Weather Activity Advice */}
                      <div className={`bg-white/5 rounded-lg p-3 mb-4 transition-opacity duration-200 ${
                        isRefreshing ? 'opacity-50' : 'opacity-100'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-sm font-medium transition-colors duration-200 ${
                            theme === 'dark' ? 'text-black/90' : 'text-white/90'
                          }`}>
                            Activity Recommendation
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
                        <p className={`text-sm transition-colors duration-200 ${
                          theme === 'dark' ? 'text-black/80' : 'text-white/80'
                        }`}>
                          {weatherService.getActivityRecommendations(
                            weather.current.temp, 
                            weather.current.description, 
                            weather.current.wind_speed
                          ).advice}
                        </p>
                      </div>

                      {/* Selected Cities */}
                      {selectedCities.length > 0 && (
                        <div className={`mt-auto transition-opacity duration-200 ${
                          isRefreshing ? 'opacity-50' : 'opacity-100'
                        }`}>
                          <div className={`text-xs mb-2 transition-colors duration-200 ${
                            theme === 'dark' ? 'text-black/60' : 'text-white/60'
                          }`}>Selected cities:</div>
                          <div className="flex flex-wrap gap-2">
                            {selectedCities.map((city) => (
                              <Badge
                                key={city}
                                variant="secondary"
                                className="bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30 cursor-pointer flex items-center gap-1 transition-all duration-200 hover:scale-105"
                                onClick={() => removeCity(city)}
                              >
                                <MapPin className="w-3 h-3" />
                                {city}
                                <X className="w-3 h-3 ml-1" />
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Quick Actions */}
                      <div className="mt-auto pt-4 flex justify-center gap-2">
                        <Button
                          onClick={handleRefreshWeather}
                          variant="outline"
                          size="sm"
                          className={`bg-white/10 border-white/20 text-white hover:bg-white/20 transition-all duration-200 ${
                            isRefreshing ? 'opacity-75 cursor-not-allowed' : ''
                          }`}
                          disabled={isRefreshing}
                        >
                          <RefreshCw className={`w-4 h-4 mr-2 transition-transform duration-200 ${
                            isRefreshing ? 'animate-spin' : 'hover:rotate-180'
                          }`} />
                          {isRefreshing ? 'Refreshing...' : 'Refresh'}
                        </Button>
                        {!selectedCities.length && (
                          <Button
                            onClick={handleRefreshWeather}
                            variant="outline"
                            size="sm"
                            className={`bg-cyan-500/20 border-cyan-400/30 text-cyan-200 hover:bg-cyan-500/30 transition-all duration-200 ${
                              isRefreshing ? 'opacity-75 cursor-not-allowed' : ''
                            }`}
                            disabled={isRefreshing}
                          >
                            <Navigation className={`w-4 h-4 mr-2 transition-transform duration-200 ${
                              isRefreshing ? 'animate-pulse' : 'hover:scale-110'
                            }`} />
                            Update GPS
                          </Button>
                        )}
                      </div>

                      {/* Refresh Overlay - Shows during refresh without replacing content */}
                      {isRefreshing && (
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                            <div className="flex items-center gap-3 text-white">
                              <RefreshCw className="w-6 h-6 animate-spin" />
                              <span className="text-sm font-medium">Updating weather...</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    // No Weather State
                    <div className="h-full flex items-center justify-center">
                      <div className={`text-center transition-colors duration-200 ${
                        theme === 'dark' ? 'text-black/60' : 'text-white/60'
                      }`}>
                        <Globe className="w-8 h-8 mx-auto mb-2" />
                        <p>No weather data available</p>
                        <Button
                          onClick={handleRefreshWeather}
                          variant="outline"
                          size="sm"
                          className={`mt-3 bg-white/10 border-white/20 hover:bg-white/20 ${
                            theme === 'dark' ? 'text-black' : 'text-white'
                          }`}
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Get Weather
                        </Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
