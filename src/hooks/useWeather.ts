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
}

export const useWeather = (options: UseWeatherOptions = {}): UseWeatherReturn => {
  const { lat, lon, city, autoFetch = true } = options;
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(city || null);

  // Get user's current location
  const getCurrentLocation = useCallback((): Promise<{ lat: number; lon: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          resolve({ lat: latitude, lon: longitude });
        },
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }, []);

  // Query for current weather
  const {
    data: weather,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['weather', currentLocation?.lat, currentLocation?.lon, selectedCity],
    queryFn: async () => {
      if (selectedCity) {
        return await weatherService.getWeatherByCity(selectedCity);
      } else if (currentLocation) {
        return await weatherService.getCurrentWeather(currentLocation.lat, currentLocation.lon);
      } else {
        throw new Error('No location or city provided');
      }
    },
    enabled: autoFetch && (!!currentLocation || !!selectedCity),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });

  // Initialize location
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        if (lat && lon) {
          setCurrentLocation({ lat, lon });
        } else if (autoFetch && !selectedCity) {
          const location = await getCurrentLocation();
          setCurrentLocation(location);
        }
      } catch (error) {
        console.error('Failed to get location:', error);
        // Fallback to default location (you can set this in your .env)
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

  const getWeatherByLocation = useCallback(async (lat: number, lon: number) => {
    setCurrentLocation({ lat, lon });
  }, []);

  const getWeatherByCity = useCallback(async (cityName: string) => {
    setCurrentLocation(null);
    setSelectedCity(cityName);
  }, []);

  return {
    weather: weather || null,
    isLoading,
    error: error ? (error as Error).message : null,
    refetch,
    getWeatherByLocation,
    getWeatherByCity,
  };
};

// Hook for weather forecast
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
    staleTime: 30 * 60 * 1000, // 30 minutes
    retry: 3,
  });
}; 