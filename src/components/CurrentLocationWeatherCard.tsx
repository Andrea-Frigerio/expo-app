import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Loader2, 
  MapPin, 
  RefreshCw, 
  Thermometer, 
  Droplets, 
  Wind, 
  Navigation,
  Globe,
  AlertCircle,
  Cloud,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { weatherService } from '../services/weatherService';

interface WeatherData {
  current: {
    temp: number;
    description: string;
    humidity: number;
    wind_speed: number;
    icon: string;
  };
  location: {
    name: string;
    country: string;
  };
}

interface CurrentLocationWeatherCardProps {
  className?: string;
}

export const CurrentLocationWeatherCard: React.FC<CurrentLocationWeatherCardProps> = ({ 
  className = '' 
}) => {
  const { theme } = useTheme();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [coordinates, setCoordinates] = useState<{ lat: number; lon: number } | null>(null);

  // Helper function to check geolocation permission state
  const checkGeolocationPermission = useCallback(async (): Promise<string> => {
    if (!('permissions' in navigator)) {
      console.log('Permissions API not available, proceeding with geolocation request');
      return 'unknown';
    }

    try {
      const permission = await navigator.permissions.query({ name: 'geolocation' });
      console.log('Current geolocation permission state:', permission.state);
      return permission.state;
    } catch (error) {
      console.warn('Could not query geolocation permission:', error);
      return 'unknown';
    }
  }, []);

  // Get current location with fresh GPS (maximumAge: 0)
  const getCurrentLocation = useCallback((): Promise<{ lat: number; lon: number }> => {
    return new Promise(async (resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      // Check permission state first
      const permissionState = await checkGeolocationPermission();
      console.log('Geolocation permission state before request:', permissionState);
      
      // Wait for permission to be granted
      if (permissionState === 'denied') {
        reject(new Error('Geolocation permission denied'));
        return;
      }
      
      // If permission is still pending, wait for it to resolve
      if (permissionState === 'prompt') {
        console.log('Waiting for geolocation permission to resolve...');
        // Wait a bit for the permission dialog to resolve
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Check permission state again after waiting
        const newPermissionState = await checkGeolocationPermission();
        console.log('Geolocation permission state after waiting:', newPermissionState);
        
        if (newPermissionState === 'denied') {
          reject(new Error('Geolocation permission denied'));
          return;
        }
        
        // If still in prompt state, wait a bit more for first-time users
        if (newPermissionState === 'prompt') {
          console.log('Permission still pending, waiting additional time for first-time users...');
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      }

      const timeoutId = setTimeout(() => {
        reject(new Error('Geolocation request timed out'));
      }, 10000);

      console.log('Attempting to get current position...');
      
      // Add a small delay to ensure permission state is fully processed
      await new Promise(resolve => setTimeout(resolve, 500));
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          clearTimeout(timeoutId);
          const { latitude, longitude } = position.coords;
          console.log('Geolocation successful:', { lat: latitude, lon: longitude });
          resolve({ lat: latitude, lon: longitude });
        },
        (error) => {
          clearTimeout(timeoutId);
          console.error('Geolocation error details:', {
            code: error.code,
            message: error.message,
            PERMISSION_DENIED: error.code === 1,
            POSITION_UNAVAILABLE: error.code === 2,
            TIMEOUT: error.code === 3
          });
          
          // If this is a permission denied error and we're on first load, 
          // try waiting a bit more and retry once
          if (error.code === 1 && permissionState !== 'denied') {
            console.log('Permission denied error on first load, waiting and retrying...');
            setTimeout(() => {
              navigator.geolocation.getCurrentPosition(
                (retryPosition) => {
                  const { latitude, longitude } = retryPosition.coords;
                  console.log('Geolocation retry successful:', { lat: latitude, lon: longitude });
                  resolve({ lat: latitude, lon: longitude });
                },
                (retryError) => {
                  console.error('Geolocation retry also failed:', retryError);
                  reject(new Error(`Geolocation error: ${retryError.message}`));
                },
                {
                  enableHighAccuracy: true,
                  timeout: 10000,
                  maximumAge: 0
                }
              );
            }, 1000);
            return;
          }
          
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0 // Always get fresh location
        }
      );
    });
  }, [checkGeolocationPermission]);

  // Reverse geocoding using OpenStreetMap Nominatim
  const getCityName = useCallback(async (lat: number, lon: number): Promise<{ name: string; country: string }> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch city name');
      }

      const data = await response.json();
      
      // Extract city name and country
      const city = data.address.city || data.address.town || data.address.village || data.address.county || 'Unknown City';
      const country = data.address.country || 'Unknown Country';
      
      return { name: city, country };
    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      return { name: 'Unknown City', country: 'Unknown Country' };
    }
  }, []);

  // Fetch weather from MET-NO API
  const fetchWeather = useCallback(async (lat: number, lon: number): Promise<WeatherData> => {
    try {
      const response = await fetch(
        `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }

      const data = await response.json();
      
      // Extract current weather from the first timeseries entry
      const current = data.properties.timeseries[0];
      const details = current.data.instant.details;
      
      // Get city name from reverse geocoding
      const location = await getCityName(lat, lon);
      
      // Map MET-NO weather codes to descriptions and icons
      const weatherCode = current.data.next_1_hours?.summary?.symbol_code || 'cloudy';
      const weatherDescription = getWeatherDescription(weatherCode);
      const weatherIcon = getWeatherIcon(weatherCode);
      
      return {
        current: {
          temp: Math.round(details.air_temperature),
          description: weatherDescription,
          humidity: Math.round(details.relative_humidity),
          wind_speed: Math.round(details.wind_speed * 3.6), // Convert m/s to km/h
          icon: weatherIcon
        },
        location
      };
    } catch (error) {
      console.error('Weather fetch failed:', error);
      throw new Error('Failed to fetch weather data');
    }
  }, [getCityName]);

  // Get weather description from MET-NO code
  const getWeatherDescription = (code: string): string => {
    const descriptions: { [key: string]: string } = {
      'clearsky_day': 'Clear sky',
      'clearsky_night': 'Clear sky',
      'clearsky_polartwilight': 'Clear sky',
      'fair_day': 'Fair',
      'fair_night': 'Fair',
      'fair_polartwilight': 'Fair',
      'partlycloudy_day': 'Partly cloudy',
      'partlycloudy_night': 'Partly cloudy',
      'partlycloudy_polartwilight': 'Partly cloudy',
      'cloudy': 'Cloudy',
      'rain': 'Rain',
      'heavyrain': 'Heavy rain',
      'snow': 'Snow',
      'heavysnow': 'Heavy snow',
      'sleet': 'Sleet',
      'fog': 'Fog',
      'thunder': 'Thunder'
    };
    
    return descriptions[code] || 'Unknown';
  };

  // Get weather icon from MET-NO code
  const getWeatherIcon = (code: string): string => {
    const icons: { [key: string]: string } = {
      'clearsky_day': '☀️',
      'clearsky_night': '🌙',
      'clearsky_polartwilight': '☀️',
      'fair_day': '🌤️',
      'fair_night': '🌤️',
      'fair_polartwilight': '🌤️',
      'partlycloudy_day': '⛅',
      'partlycloudy_night': '⛅',
      'partlycloudy_polartwilight': '⛅',
      'cloudy': '☁️',
      'rain': '🌧️',
      'heavyrain': '🌧️',
      'snow': '❄️',
      'heavysnow': '❄️',
      'sleet': '🌨️',
      'fog': '🌫️',
      'thunder': '⛈️'
    };
    
    return icons[code] || '🌤️';
  };

  // Main weather fetch function
  const fetchWeatherData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('=== Starting weather data fetch ===');
      console.log('Navigator geolocation available:', !!navigator.geolocation);
      
      // Get fresh GPS location
      console.log('Requesting current location...');
      const location = await getCurrentLocation();
      console.log('Location obtained successfully:', location);
      setCoordinates(location);
      
      // Fetch weather data
      console.log('Fetching weather data for coordinates:', location);
      const weatherData = await fetchWeather(location.lat, location.lon);
      setWeather(weatherData);
      const now = new Date();
      setLastUpdated(now);
      
      // Save to localStorage with timestamp
      try {
        localStorage.setItem('mindtide-weather-data', JSON.stringify(weatherData));
        localStorage.setItem('mindtide-weather-last-fetch', now.toISOString());
        console.log('Weather data cached successfully');
      } catch (cacheError) {
        console.warn('Failed to cache weather data:', cacheError);
      }
      
      console.log('=== Weather data fetch completed successfully ===');
    } catch (error) {
      console.error('=== Weather data fetch failed ===');
      console.error('Error details:', error);
      setError(error instanceof Error ? error.message : 'Unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [getCurrentLocation, fetchWeather]);

  // Manual refresh function
  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    
    // Clear cache to force fresh data
    try {
      localStorage.removeItem('mindtide-weather-data');
      localStorage.removeItem('mindtide-weather-last-fetch');
      console.log('Cache cleared for manual refresh');
    } catch (cacheError) {
      console.warn('Failed to clear cache:', cacheError);
    }
    
    try {
      await fetchWeatherData();
    } finally {
      setIsRefreshing(false);
    }
  }, [fetchWeatherData]);

  // Check for cached weather data on mount and handle page unload
  useEffect(() => {
    const checkCachedWeather = () => {
      try {
        console.log('=== Component mounted, checking cached weather ===');
        const cachedData = localStorage.getItem('mindtide-weather-data');
        const lastFetch = localStorage.getItem('mindtide-weather-last-fetch');
        
        if (cachedData && lastFetch) {
          const lastFetchTime = new Date(lastFetch).getTime();
          const currentTime = new Date().getTime();
          const timeDiff = currentTime - lastFetchTime;
          const cacheExpiry = 60 * 60 * 1000; // 60 minutes in milliseconds
          
          if (timeDiff < cacheExpiry) {
            // Use cached data if it's still valid
            console.log('Using cached weather data, last updated:', new Date(lastFetch).toLocaleTimeString());
            const parsedData = JSON.parse(cachedData);
            setWeather(parsedData);
            setLastUpdated(new Date(lastFetch));
            setIsLoading(false);
            return;
          }
        }
        
        // No valid cache, fetch fresh data
        console.log('No valid cache found, fetching fresh weather data...');
        fetchWeatherData();
      } catch (error) {
        console.error('Error checking cache:', error);
        fetchWeatherData();
      }
    };

    // Check cache on mount
    console.log('=== Component useEffect triggered ===');
    checkCachedWeather();

    // Set a flag when the page is about to unload (user closing website)
    const handleBeforeUnload = () => {
      localStorage.setItem('mindtide-page-unloaded', 'true');
    };

    // Check if user returned after closing the entire website
    const wasUnloaded = localStorage.getItem('mindtide-page-unloaded');
    if (wasUnloaded) {
      localStorage.removeItem('mindtide-page-unloaded');
      console.log('User returned after closing website, checking if cache needs refresh...');
      
      // Check if cache is expired or if it's been more than 60 minutes
      const lastFetch = localStorage.getItem('mindtide-weather-last-fetch');
      if (lastFetch) {
        const lastFetchTime = new Date(lastFetch).getTime();
        const currentTime = new Date().getTime();
        const timeDiff = currentTime - lastFetchTime;
        const cacheExpiry = 60 * 60 * 1000; // 60 minutes
        
        if (timeDiff >= cacheExpiry) {
          console.log('Cache expired, fetching fresh weather data...');
          fetchWeatherData();
        } else {
          console.log('Cache still valid, using cached data');
        }
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [fetchWeatherData]);

  // Loading state
  if (isLoading) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
        <CardContent className="p-0 flex flex-col h-full">
          <div className="text-center py-8 flex-1 flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <Loader2 className={`w-10 h-10 animate-spin ${theme === 'dark' ? 'text-[#9570DD]' : 'text-cyan-400'}`} />
              <div className={`absolute inset-0 w-10 h-10 border-2 ${theme === 'dark' ? 'border-[#9570DD]/30' : 'border-cyan-400/30'} rounded-full animate-pulse`}></div>
            </div>
            
            <div className="space-y-2">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                Updating Weather
              </h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/80' : 'text-white/80'} font-medium`}>
                Getting your current location
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
                This may take a few seconds
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
        <CardContent className="p-0 flex flex-col h-full">
          <div className="text-center py-8 flex-1 flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <AlertCircle className="w-10 h-10 text-red-400" />
              <div className="absolute inset-0 w-10 h-10 border-2 border-red-400/30 rounded-full animate-pulse"></div>
            </div>
            
            <div className="space-y-2">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                Weather Unavailable
              </h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/80' : 'text-white/80'} font-medium`}>
                {error.includes('Geolocation') ? 'Location access denied' : 'Unable to fetch weather data'}
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
                Please check your location permissions
              </p>
            </div>
            
            <Button
              onClick={handleRefresh}
              variant="outline"
              size="sm"
              className={`border-white/20 hover:bg-white/10 transition-all duration-200 ${
                theme === 'dark' ? 'text-black' : 'text-white'
              }`}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Weather display
  if (weather) {
    return (
      <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
        <CardContent className="p-0 flex flex-col h-full">
          {/* Compact Header */}
          <div className="flex items-center justify-between mb-3">
            <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-[#9570DD]' : 'text-mindTurquoise'} flex items-center gap-2`}>
              <Cloud className="w-4 h-4" />
              Current Weather
            </h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="text-white/70 hover:text-white p-1"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''} text-cyan-400`} />
            </Button>
          </div>

          <div className="space-y-3 flex-1 flex flex-col">
            {/* Current Weather */}
            <div className="flex items-center gap-2">
              <div className="text-6xl">{weather.current.icon}</div>
              <div className="flex-1">
                <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {weather.current.temp}°C
                </p>
                <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'} line-clamp-2`}>
                  {weather.current.description}
                </p>
              </div>
              <div className="text-right text-xs">
                <Badge 
                  variant="secondary" 
                  className={`text-xs px-2 py-1 transition-all duration-200 ${
                    theme === 'dark' 
                      ? 'bg-cyan-400/20 text-black hover:bg-cyan-400 hover:text-black' 
                      : 'bg-purple-500/20 text-white hover:bg-purple-500 hover:text-white'
                  }`}
                >
                  Current
                </Badge>
              </div>
            </div>

            {/* Location Info */}
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <div className="flex-1">
                <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {weather.location.name}, {weather.location.country}
                </p>
              </div>
              <Badge 
                variant="secondary" 
                className={`text-xs px-2 py-1 transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'bg-cyan-400/20 text-black hover:bg-cyan-400 hover:text-black' 
                    : 'bg-purple-500/20 text-white hover:bg-purple-500 hover:text-white'
                }`}
              >
                GPS
              </Badge>
            </div>

            {/* Weather Details */}
            <div className="grid grid-cols-1 gap-3 mt-4">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-400" />
                <div>
                  <p className={`text-xs ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                    Humidity
                  </p>
                  <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                    {weather.current.humidity}%
                  </p>
                </div>
              </div>
            </div>

            {/* Weather Activity Advice */}
            <div className={`bg-white/5 rounded-lg p-3 mt-3 transition-all duration-200`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-black/90' : 'text-white/90'}`}>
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
              <p className={`text-xs ${theme === 'dark' ? 'text-black/80' : 'text-white/80'}`}>
                {weatherService.getActivityRecommendations(
                  weather.current.temp, 
                  weather.current.description, 
                  weather.current.wind_speed
                ).advice}
              </p>
            </div>

            {/* Additional Info */}
            <div className="flex justify-between text-xs mt-3">
              <div className="flex items-center gap-1">
                <Wind className="w-3 h-3 text-gray-400" />
                <span className={`${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {weather.current.wind_speed} km/h
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className={`${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Now'}
                </span>
              </div>
            </div>


          </div>


        </CardContent>
      </Card>
    );
  }

  // Fallback state
  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
      <CardContent className="p-0 flex flex-col h-full">
        <div className="text-center py-8 flex-1 flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            <Globe className="w-10 h-10 text-cyan-400" />
            <div className="absolute inset-0 w-10 h-10 border-2 border-cyan-400/30 rounded-full animate-pulse"></div>
          </div>
          
          <div className="space-y-2">
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
              Ready for Weather
            </h3>
            <p className={`text-sm ${theme === 'dark' ? 'text-black/80' : 'text-white/80'} font-medium`}>
              Get current weather for your location
            </p>
            <p className={`text-xs ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
              Tap the button below to start
            </p>
          </div>
          
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            className={`border-white/20 hover:bg-white/10 transition-all duration-200 ${
              theme === 'dark' ? 'text-black' : 'text-white'
            }`}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Get Weather
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
