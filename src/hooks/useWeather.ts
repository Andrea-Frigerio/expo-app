import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { weatherService, WeatherData } from '../services/weatherService';

interface UseWeatherOptions {
  lat?: number;
  lon?: number;
  city?: string;
  autoFetch?: boolean;
}

interface UseWeatherReturn {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
  getWeatherByLocation: (lat: number, lon: number) => Promise<void>;
  getWeatherByCity: (city: string) => Promise<void>;
  forceGPSRefresh: () => Promise<{ lat: number; lon: number }>;
}

// Cache utilities
const CACHE_KEYS = {
  WEATHER_DATA: 'mindtide-weather-data',
  LOCATION: 'mindtide-cached-location',
  CITY: 'mindtide-cached-city',
  LAST_FETCH: 'mindtide-weather-last-fetch'
};

const CACHE_DURATION = 60 * 60 * 1000; // 60 minutes in milliseconds

const getCachedWeather = (): WeatherData | null => {
  try {
    const cached = localStorage.getItem(CACHE_KEYS.WEATHER_DATA);
    const lastFetch = localStorage.getItem(CACHE_KEYS.LAST_FETCH);
    
    if (!cached || !lastFetch) return null;
    
    const timestamp = parseInt(lastFetch);
    const isExpired = Date.now() - timestamp > CACHE_DURATION;
    
    if (isExpired) {
      // Clean up expired cache
      localStorage.removeItem(CACHE_KEYS.WEATHER_DATA);
      localStorage.removeItem(CACHE_KEYS.LAST_FETCH);
      return null;
    }
    
    return JSON.parse(cached);
  } catch (error) {
    console.error('Error reading cached weather:', error);
    return null;
  }
};

const setCachedWeather = (weather: WeatherData): void => {
  try {
    localStorage.setItem(CACHE_KEYS.WEATHER_DATA, JSON.stringify(weather));
    localStorage.setItem(CACHE_KEYS.LAST_FETCH, Date.now().toString());
  } catch (error) {
    console.error('Error caching weather data:', error);
  }
};

const clearWeatherCache = (): void => {
  try {
    localStorage.removeItem(CACHE_KEYS.WEATHER_DATA);
    localStorage.removeItem(CACHE_KEYS.LAST_FETCH);
  } catch (error) {
    console.error('Error clearing weather cache:', error);
  }
};

export const useWeather = (options: UseWeatherOptions = {}): UseWeatherReturn => {
  const { lat, lon, city, autoFetch = true } = options;
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(city || null);
  const [isLocationLoading, setIsLocationLoading] = useState(false);

  // Get user's current location with better error handling
  const getCurrentLocation = useCallback((): Promise<{ lat: number; lon: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      const timeoutId = setTimeout(() => {
        reject(new Error('Geolocation request timed out'));
      }, 5000); // 5 second timeout

      navigator.geolocation.getCurrentPosition(
        (position) => {
          clearTimeout(timeoutId);
          const { latitude, longitude } = position.coords;
          resolve({ lat: latitude, lon: longitude });
        },
        (error) => {
          clearTimeout(timeoutId);
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: false, // Changed to false for faster response
          timeout: 5000, // Reduced timeout
          maximumAge: 300000, // 5 minutes cache
        }
      );
    });
  }, []);

  // Query for current weather with comprehensive caching - NO AUTO REFRESH
  const {
    data: weather,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['weather', currentLocation?.lat, currentLocation?.lon, selectedCity],
    queryFn: async () => {
      // First, try to get cached weather data
      const cachedWeather = getCachedWeather();
      if (cachedWeather) {
        console.log('Using cached weather data (60 min cache)');
        return cachedWeather;
      }

      // If no cache, fetch fresh data
      let freshWeather: WeatherData;
      try {
        if (selectedCity) {
          freshWeather = await weatherService.getWeatherByCity(selectedCity);
        } else if (currentLocation) {
          // Use the new fallback method for better reliability
          freshWeather = await weatherService.getCurrentWeatherWithFallback(currentLocation.lat, currentLocation.lon);
        } else {
          throw new Error('No location or city provided');
        }

        // Cache the fresh weather data
        setCachedWeather(freshWeather);
        console.log('Fetched and cached fresh weather data (60 min cache)');
        
        return freshWeather;
      } catch (error) {
        console.error('Weather fetch failed:', error);
        
        // If we have coordinates but no weather data, try fallback
        if (currentLocation && !selectedCity) {
          try {
            console.log('Attempting fallback weather data...');
            const fallbackWeather = await weatherService.getCurrentWeatherWithFallback(currentLocation.lat, currentLocation.lon);
            setCachedWeather(fallbackWeather);
            return fallbackWeather;
          } catch (fallbackError) {
            console.error('Fallback weather also failed:', fallbackError);
            throw error; // Throw original error
          }
        } else {
          throw error;
        }
      }
    },
    enabled: autoFetch && (!!currentLocation || !!selectedCity),
    staleTime: CACHE_DURATION, // 60 minutes - data considered fresh
    gcTime: CACHE_DURATION * 2, // 2 hours - keep in memory longer
    retry: 3, // Increased retries for better reliability
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
    refetchOnWindowFocus: false, // NO auto-refresh on window focus
    refetchOnMount: false, // NO auto-refresh on mount if we have cached data
    refetchOnReconnect: false, // NO auto-refresh on reconnect
    refetchInterval: false, // NO automatic polling
  });

  // Initialize location with better fallback handling
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        if (lat && lon) {
          setCurrentLocation({ lat, lon });
        } else if (autoFetch && !selectedCity) {
          setIsLocationLoading(true);
          
          // Check if we have cached location in localStorage
          const cachedLocation = localStorage.getItem(CACHE_KEYS.LOCATION);
          if (cachedLocation) {
            try {
              const { lat: cachedLat, lon: cachedLon, timestamp } = JSON.parse(cachedLocation);
              const isExpired = Date.now() - timestamp > 30 * 60 * 1000; // 30 minutes
              
              if (!isExpired) {
                setCurrentLocation({ lat: cachedLat, lon: cachedLon });
                setIsLocationLoading(false);
                return;
              }
            } catch (e) {
              // Invalid cached data, continue to get fresh location
            }
          }

          const location = await getCurrentLocation();
          setCurrentLocation(location);
          
          // Cache the location
          localStorage.setItem(CACHE_KEYS.LOCATION, JSON.stringify({
            ...location,
            timestamp: Date.now()
          }));
          
          setIsLocationLoading(false);
        }
      } catch (error) {
        console.error('Failed to get location:', error);
        setIsLocationLoading(false);
        
        // Try to use cached location even if expired
        const cachedLocation = localStorage.getItem(CACHE_KEYS.LOCATION);
        if (cachedLocation) {
          try {
            const { lat: cachedLat, lon: cachedLon } = JSON.parse(cachedLocation);
            setCurrentLocation({ lat: cachedLat, lon: cachedLon });
            return;
          } catch (e) {
            // Invalid cached data
          }
        }
        
        // Fallback to default location
        const defaultLat = import.meta.env.VITE_DEFAULT_LAT;
        const defaultLon = import.meta.env.VITE_DEFAULT_LON;
        
        if (defaultLat && defaultLon) {
          setCurrentLocation({ 
            lat: parseFloat(defaultLat), 
            lon: parseFloat(defaultLon) 
          });
        }
      }
    };

    initializeLocation();
  }, [lat, lon, selectedCity, autoFetch, getCurrentLocation]);

  // Refresh location when page becomes visible (reload scenario)
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (document.visibilityState === 'visible' && autoFetch && !selectedCity && !currentLocation) {
        console.log('Page became visible, refreshing location...');
        setIsLocationLoading(true);
        try {
          const location = await getCurrentLocation();
          setCurrentLocation(location);
          
          // Cache the fresh location
          localStorage.setItem(CACHE_KEYS.LOCATION, JSON.stringify({
            ...location,
            timestamp: Date.now()
          }));
        } catch (error) {
          console.error('Failed to refresh location on visibility change:', error);
        } finally {
          setIsLocationLoading(false);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [autoFetch, selectedCity, currentLocation, getCurrentLocation]);

  const getWeatherByLocation = useCallback(async (lat: number, lon: number) => {
    setCurrentLocation({ lat, lon });
    setSelectedCity(null);
    
    // Clear weather cache when location changes
    clearWeatherCache();
    
    // Cache the new location
    localStorage.setItem(CACHE_KEYS.LOCATION, JSON.stringify({
      lat,
      lon,
      timestamp: Date.now()
    }));
  }, []);

  const getWeatherByCity = useCallback(async (cityName: string) => {
    setCurrentLocation(null);
    setSelectedCity(cityName);
    
    // Clear weather cache when city changes
    clearWeatherCache();
    
    // Cache the selected city
    localStorage.setItem(CACHE_KEYS.CITY, cityName);
  }, []);

  // Enhanced refetch that clears cache
  const enhancedRefetch = useCallback(() => {
    clearWeatherCache();
    refetch();
  }, [refetch]);

  // Force GPS refresh for current location
  const forceGPSRefresh = useCallback(async () => {
    if (!navigator.geolocation) {
      throw new Error('Geolocation not supported');
    }

    return new Promise<{ lat: number; lon: number }>((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error('GPS refresh timed out'));
      }, 10000);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          clearTimeout(timeoutId);
          const { latitude, longitude } = position.coords;
          resolve({ lat: latitude, lon: longitude });
        },
        (error) => {
          clearTimeout(timeoutId);
          reject(new Error(`GPS error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0 // Force fresh location
        }
      );
    });
  }, []);

  return {
    weather: weather || null,
    isLoading: isLoading || isLocationLoading,
    error: error ? (error as Error).message : null,
    refetch: enhancedRefetch,
    getWeatherByLocation,
    getWeatherByCity,
    forceGPSRefresh,
  };
};

// Hook for weather forecast with improved caching
export const useWeatherForecast = (lat?: number, lon?: number) => {
  return useQuery({
    queryKey: ['weather-forecast', lat, lon],
    queryFn: async () => {
      if (!lat || !lon) {
        throw new Error('Latitude and longitude are required for forecast');
      }
      return await weatherService.getWeatherForecast(lat, lon);
    },
    enabled: !!lat && !!lon,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
    retry: 2,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
  });
}; 