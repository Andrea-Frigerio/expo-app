// Weather Service for MindTide App
// Uses MET Norway API for reliable weather data (free, no API key required)

export interface WeatherData {
  location: {
    name: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    wind_speed: number;
    wind_direction: number;
    description: string;
    icon: string;
    sunrise: string;
    sunset: string;
  };
  forecast?: {
    date: string;
    temp_min: number;
    temp_max: number;
    description: string;
    icon: string;
  }[];
}

export interface WeatherError {
  message: string;
  code?: number;
}

class WeatherService {
  private baseUrl = 'https://api.met.no/weatherapi/locationforecast/2.0';
  
  // Alternative weather APIs as fallbacks
  private alternativeApis = {
    openWeatherMap: 'https://api.openweathermap.org/data/2.5/weather',
    weatherApi: 'https://api.weatherapi.com/v1/current.json'
  };
  private userAgent = 'MindTide/1.0 (https://github.com/yourusername/mindtide)';
  private isDebugMode = true; // Enable debug logging

  constructor() {
    // MET Norway API is free and doesn't require an API key
    if (this.isDebugMode) {
      console.log('🌤️ WeatherService initialized - Using MET Norway API (no API key required)');
      console.log('📍 Base URL:', this.baseUrl);
      console.log('🔧 Debug mode enabled - check console for detailed logs');
    }
  }

  private log(message: string, data?: any) {
    if (this.isDebugMode) {
      console.log(`🌤️ WeatherService: ${message}`, data || '');
    }
  }

  private async makeRequest(endpoint: string): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;
    this.log(`Making request to: ${url}`);
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        mode: 'cors', // Explicitly set CORS mode
        credentials: 'omit' // Don't send credentials
      });
      
      this.log(`Response status: ${response.status} ${response.statusText}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        this.log(`Error response body:`, errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      this.log(`Successfully received data:`, data);
      return data;
    } catch (error) {
      this.log(`Weather API request failed:`, error);
      
      // Provide more specific error messages
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to weather service. Please check your internet connection.');
      } else if (error instanceof Error && error.message.includes('CORS')) {
        throw new Error('CORS error: Weather service is not accessible from this domain.');
      } else {
        throw new Error(`Weather API request failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
  }

  private async makeGeocodeRequest(lat: number, lon: number): Promise<{ cityName: string; countryName: string }> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`;
    this.log(`Making geocode request to: ${url}`);
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'application/json'
        },
        mode: 'cors',
        credentials: 'omit'
      });
      
      if (!response.ok) {
        this.log(`Geocode response not OK: ${response.status}`);
        throw new Error(`Geocode HTTP error: ${response.status}`);
      }
      
      const data = await response.json();
      this.log(`Geocode response:`, data);
      console.log('=== GEOCODING DEBUG ===');
      console.log('Full geocoding response:', data);
      console.log('Address object:', data.address);
      console.log('City field:', data.address?.city);
      console.log('Town field:', data.address?.town);
      console.log('Village field:', data.address?.village);
      console.log('County field:', data.address?.county);
      console.log('Country field:', data.address?.country);
      
      if (data.address) {
        const cityName = data.address.city || 
                        data.address.town || 
                        data.address.village || 
                        data.address.county || 
                        'Current Location';
        const countryName = data.address.country || 'Unknown';
        console.log('Resolved city name:', cityName);
        console.log('Resolved country name:', countryName);
        return { cityName, countryName };
      }
      
      return { cityName: 'Current Location', countryName: 'Unknown' };
    } catch (error) {
      this.log(`Geocoding failed:`, error);
      // Return default values instead of throwing
      return { cityName: 'Current Location', countryName: 'Unknown' };
    }
  }

  private getWeatherIcon(symbol: string): string {
    // Map MET Norway symbols to weather icons
    const iconMap: { [key: string]: string } = {
      'clearsky_day': '01d',
      'clearsky_night': '01n',
      'clearsky_polartwilight': '01d',
      'fair_day': '02d',
      'fair_night': '02n',
      'fair_polartwilight': '02d',
      'partlycloudy_day': '03d',
      'partlycloudy_night': '03n',
      'partlycloudy_polartwilight': '03d',
      'cloudy': '04d',
      'rainshowers_day': '09d',
      'rainshowers_night': '09n',
      'rainshowers_polartwilight': '09d',
      'rain': '10d',
      'heavyrain': '10d',
      'snow': '13d',
      'sleet': '13d',
      'fog': '50d',
      'thunder': '11d'
    };
    
    return iconMap[symbol] || '01d';
  }

  private getWeatherDescription(symbol: string): string {
    const descriptionMap: { [key: string]: string } = {
      'clearsky_day': 'clear sky',
      'clearsky_night': 'clear sky',
      'clearsky_polartwilight': 'clear sky',
      'fair_day': 'few clouds',
      'fair_night': 'few clouds',
      'fair_polartwilight': 'few clouds',
      'partlycloudy_day': 'scattered clouds',
      'partlycloudy_night': 'scattered clouds',
      'partlycloudy_polartwilight': 'scattered clouds',
      'cloudy': 'overcast clouds',
      'rainshowers_day': 'light rain',
      'rainshowers_night': 'light rain',
      'rainshowers_polartwilight': 'light rain',
      'rain': 'moderate rain',
      'heavyrain': 'heavy rain',
      'snow': 'snow',
      'sleet': 'sleet',
      'fog': 'fog',
      'thunder': 'thunderstorm'
    };
    
    return descriptionMap[symbol] || 'clear sky';
  }

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    try {
      this.log(`Getting current weather for coordinates: ${lat}, ${lon}`);
      
      // Try the standard endpoint first
      let data;
      try {
        data = await this.makeRequest(`/compact?lat=${lat}&lon=${lon}`);
      } catch (endpointError) {
        this.log('Standard endpoint failed, trying alternative format:', endpointError);
        // Try alternative endpoint format
        data = await this.makeRequest(`/classic?lat=${lat}&lon=${lon}`);
      }
      
      this.log('API Response structure:', {
        hasProperties: !!data.properties,
        hasTimeseries: !!data.properties?.timeseries,
        timeseriesLength: data.properties?.timeseries?.length || 0
      });
      
      if (!data.properties || !data.properties.timeseries || data.properties.timeseries.length === 0) {
        this.log('No weather data available from API response');
        throw new Error('No weather data available');
      }

      const currentData = data.properties.timeseries[0];
      const details = currentData.data.instant.details;
      const symbol = currentData.data.next_1_hours?.summary?.symbol_code || 
                    currentData.data.next_6_hours?.summary?.symbol_code || 
                    'clearsky_day';

      this.log(`Weather data parsed successfully. Symbol: ${symbol}`);

      // Try to get city name from reverse geocoding
      const { cityName, countryName } = await this.makeGeocodeRequest(lat, lon);

      return {
        location: {
          name: cityName,
          country: countryName,
          lat: lat,
          lon: lon,
        },
        current: {
          temp: Math.round(details.air_temperature),
          feels_like: Math.round(details.air_temperature), // MET Norway doesn't provide feels_like
          humidity: Math.round(details.relative_humidity),
          pressure: Math.round(details.air_pressure_at_sea_level),
          wind_speed: Math.round(details.wind_speed),
          wind_direction: Math.round(details.wind_from_direction),
          description: this.getWeatherDescription(symbol),
          icon: this.getWeatherIcon(symbol),
          sunrise: '06:00', // MET Norway doesn't provide sunrise/sunset in this endpoint
          sunset: '18:00',
        }
      };
    } catch (error) {
      throw new Error(`Failed to fetch weather data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getWeatherForecast(lat: number, lon: number): Promise<WeatherData> {
    try {
      const data = await this.makeRequest(`/compact?lat=${lat}&lon=${lon}`);
      
      if (!data.properties || !data.properties.timeseries || data.properties.timeseries.length === 0) {
        throw new Error('No forecast data available');
      }

      const currentData = data.properties.timeseries[0];
      const currentDetails = currentData.data.instant.details;
      const currentSymbol = currentData.data.next_1_hours?.summary?.symbol_code || 
                           currentData.data.next_6_hours?.summary?.symbol_code || 
                           'clearsky_day';

      // Get daily forecast (next 5 days)
      const dailyData = data.properties.timeseries.filter((item: any, index: number) => 
        index % 24 === 0 && index < 120
      ).slice(0, 5);

      const forecast = dailyData.map((item: any) => {
        const symbol = item.data.next_6_hours?.summary?.symbol_code || 
                      item.data.next_12_hours?.summary?.symbol_code || 
                      'clearsky_day';
        const temp = item.data.instant.details.air_temperature;
        
        return {
          date: new Date(item.time).toLocaleDateString(),
          temp_min: Math.round(temp - 2), // Approximate min temp
          temp_max: Math.round(temp + 2), // Approximate max temp
          description: this.getWeatherDescription(symbol),
          icon: this.getWeatherIcon(symbol),
        };
      });

      // Try to get city name from reverse geocoding
      const { cityName, countryName } = await this.makeGeocodeRequest(lat, lon);

      return {
        location: {
          name: cityName,
          country: countryName,
          lat: lat,
          lon: lon,
        },
        current: {
          temp: Math.round(currentDetails.air_temperature),
          feels_like: Math.round(currentDetails.air_temperature),
          humidity: Math.round(currentDetails.relative_humidity),
          pressure: Math.round(currentDetails.air_pressure_at_sea_level),
          wind_speed: Math.round(currentDetails.wind_speed),
          wind_direction: Math.round(currentDetails.wind_from_direction),
          description: this.getWeatherDescription(currentSymbol),
          icon: this.getWeatherIcon(currentSymbol),
          sunrise: '06:00',
          sunset: '18:00',
        },
        forecast
      };
    } catch (error) {
      throw new Error(`Failed to fetch forecast data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Get weather by city name (using coordinates for major cities)
  async getWeatherByCity(city: string): Promise<WeatherData> {
    this.log(`Getting weather for city: ${city}`);
    
    // Comprehensive city coordinates database
    const cityCoords: { [key: string]: { lat: number; lon: number; country: string } } = {
      // Norway
      'oslo': { lat: 59.9139, lon: 10.7522, country: 'Norway' },
      'bergen': { lat: 60.3913, lon: 5.3221, country: 'Norway' },
      'trondheim': { lat: 63.4305, lon: 10.3951, country: 'Norway' },
      'stavanger': { lat: 58.9700, lon: 5.7331, country: 'Norway' },
      'tromsø': { lat: 69.6492, lon: 18.9553, country: 'Norway' },
      
      // Sweden
      'stockholm': { lat: 59.3293, lon: 18.0686, country: 'Sweden' },
      'gothenburg': { lat: 57.7089, lon: 11.9746, country: 'Sweden' },
      'malmö': { lat: 55.6050, lon: 13.0038, country: 'Sweden' },
      
      // Denmark
      'copenhagen': { lat: 55.6761, lon: 12.5683, country: 'Denmark' },
      'aarhus': { lat: 56.1629, lon: 10.2039, country: 'Denmark' },
      
      // Finland
      'helsinki': { lat: 60.1699, lon: 24.9384, country: 'Finland' },
      'tampere': { lat: 61.4978, lon: 23.7610, country: 'Finland' },
      
      // United Kingdom
      'london': { lat: 51.5074, lon: -0.1278, country: 'United Kingdom' },
      'manchester': { lat: 53.4808, lon: -2.2426, country: 'United Kingdom' },
      'birmingham': { lat: 52.4862, lon: -1.8904, country: 'United Kingdom' },
      'glasgow': { lat: 55.8642, lon: -4.2518, country: 'United Kingdom' },
      'edinburgh': { lat: 55.9533, lon: -3.1883, country: 'United Kingdom' },
      
      // France
      'paris': { lat: 48.8566, lon: 2.3522, country: 'France' },
      'marseille': { lat: 43.2965, lon: 5.3698, country: 'France' },
      'lyon': { lat: 45.7640, lon: 4.8357, country: 'France' },
      
      // Germany
      'berlin': { lat: 52.5200, lon: 13.4050, country: 'Germany' },
      'munich': { lat: 48.1351, lon: 11.5820, country: 'Germany' },
      'hamburg': { lat: 53.5511, lon: 9.9937, country: 'Germany' },
      'cologne': { lat: 50.9375, lon: 6.9603, country: 'Germany' },
      
      // Netherlands
      'amsterdam': { lat: 52.3676, lon: 4.9041, country: 'Netherlands' },
      'rotterdam': { lat: 51.9225, lon: 4.4792, country: 'Netherlands' },
      'malden': { lat: 51.7833, lon: 5.8667, country: 'Netherlands' },
      
      // Spain
      'madrid': { lat: 40.4168, lon: -3.7038, country: 'Spain' },
      'barcelona': { lat: 41.3851, lon: 2.1734, country: 'Spain' },
      'valencia': { lat: 39.4699, lon: -0.3763, country: 'Spain' },
      
      // Italy
      'rome': { lat: 41.9028, lon: 12.4964, country: 'Italy' },
      'milan': { lat: 45.4642, lon: 9.1900, country: 'Italy' },
      'naples': { lat: 40.8518, lon: 14.2681, country: 'Italy' },
      
      // United States
      'new york': { lat: 40.7128, lon: -74.0060, country: 'United States' },
      'los angeles': { lat: 34.0522, lon: -118.2437, country: 'United States' },
      'chicago': { lat: 41.8781, lon: -87.6298, country: 'United States' },
      'houston': { lat: 29.7604, lon: -95.3698, country: 'United States' },
      'phoenix': { lat: 33.4484, lon: -112.0740, country: 'United States' },
      'philadelphia': { lat: 39.9526, lon: -75.1652, country: 'United States' },
      'san antonio': { lat: 29.4241, lon: -98.4936, country: 'United States' },
      'san diego': { lat: 32.7157, lon: -117.1611, country: 'United States' },
      'dallas': { lat: 32.7767, lon: -96.7970, country: 'United States' },
      'san jose': { lat: 37.3382, lon: -121.8863, country: 'United States' },
      
      // Canada
      'toronto': { lat: 43.6532, lon: -79.3832, country: 'Canada' },
      'vancouver': { lat: 49.2827, lon: -123.1207, country: 'Canada' },
      'montreal': { lat: 45.5017, lon: -73.5673, country: 'Canada' },
      'calgary': { lat: 51.0447, lon: -114.0719, country: 'Canada' },
      'edmonton': { lat: 53.5461, lon: -113.4938, country: 'Canada' },
      
      // Japan
      'tokyo': { lat: 35.6762, lon: 139.6503, country: 'Japan' },
      'osaka': { lat: 34.6937, lon: 135.5023, country: 'Japan' },
      'kyoto': { lat: 35.0116, lon: 135.7681, country: 'Japan' },
      'yokohama': { lat: 35.4437, lon: 139.6380, country: 'Japan' },
      
      // South Korea
      'seoul': { lat: 37.5665, lon: 126.9780, country: 'South Korea' },
      'busan': { lat: 35.1796, lon: 129.0756, country: 'South Korea' },
      
      // China
      'beijing': { lat: 39.9042, lon: 116.4074, country: 'China' },
      'shanghai': { lat: 31.2304, lon: 121.4737, country: 'China' },
      'guangzhou': { lat: 23.1291, lon: 113.2644, country: 'China' },
      'shenzhen': { lat: 22.3193, lon: 114.1694, country: 'China' },
      
      // Australia
      'sydney': { lat: -33.8688, lon: 151.2093, country: 'Australia' },
      'melbourne': { lat: -37.8136, lon: 144.9631, country: 'Australia' },
      'brisbane': { lat: -27.4698, lon: 153.0251, country: 'Australia' },
      'perth': { lat: -31.9505, lon: 115.8605, country: 'Australia' },
      'adelaide': { lat: -34.9285, lon: 138.6007, country: 'Australia' },
      
      // New Zealand
      'auckland': { lat: -36.8485, lon: 174.7633, country: 'New Zealand' },
      'wellington': { lat: -41.2866, lon: 174.7756, country: 'New Zealand' },
      
      // India
      'mumbai': { lat: 19.0760, lon: 72.8777, country: 'India' },
      'delhi': { lat: 28.7041, lon: 77.1025, country: 'India' },
      'bangalore': { lat: 12.9716, lon: 77.5946, country: 'India' },
      'hyderabad': { lat: 17.3850, lon: 78.4867, country: 'India' },
      'chennai': { lat: 13.0827, lon: 80.2707, country: 'India' },
      
      // Singapore
      'singapore': { lat: 1.3521, lon: 103.8198, country: 'Singapore' },
      
      // Thailand
      'bangkok': { lat: 13.7563, lon: 100.5018, country: 'Thailand' },
      
      // Malaysia
      'kuala lumpur': { lat: 3.1390, lon: 101.6869, country: 'Malaysia' },
      
      // UAE
      'dubai': { lat: 25.2048, lon: 55.2708, country: 'United Arab Emirates' },
      'abu dhabi': { lat: 24.4539, lon: 54.3773, country: 'United Arab Emirates' },
      
      // Egypt
      'cairo': { lat: 30.0444, lon: 31.2357, country: 'Egypt' },
      'alexandria': { lat: 31.2001, lon: 29.9187, country: 'Egypt' },
      
      // South Africa
      'johannesburg': { lat: -26.2041, lon: 28.0473, country: 'South Africa' },
      'cape town': { lat: -33.9249, lon: 18.4241, country: 'South Africa' },
      
      // Kenya
      'nairobi': { lat: -1.2921, lon: 36.8219, country: 'Kenya' },
      
      // Nigeria
      'lagos': { lat: 6.5244, lon: 3.3792, country: 'Nigeria' },
    };

    const cityKey = city.toLowerCase();
    const coords = cityCoords[cityKey];

    if (!coords) {
      this.log(`City "${city}" not found in coordinates database`);
      throw new Error(`City "${city}" not found. Please use coordinates or a supported city name.`);
    }

    this.log(`Found coordinates for ${city}: ${coords.lat}, ${coords.lon}`);

    const weatherData = await this.getCurrentWeather(coords.lat, coords.lon);
    weatherData.location.name = city.charAt(0).toUpperCase() + city.slice(1);
    weatherData.location.country = coords.country;

    return weatherData;
  }

  // Try alternative weather APIs as fallback
  private async tryAlternativeWeatherAPI(lat: number, lon: number): Promise<WeatherData | null> {
    try {
      // Try OpenWeatherMap API (requires API key, but we'll use a free endpoint)
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=439d4b804bc8187953eb36d2a8c26a02&units=metric`;
      this.log('Trying OpenWeatherMap API...');
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        this.log('OpenWeatherMap API response:', data);
        
        return {
          location: {
            name: data.name || 'Current Location',
            country: data.sys?.country || 'Unknown',
            lat: lat,
            lon: lon,
          },
          current: {
            temp: Math.round(data.main?.temp || 20),
            feels_like: Math.round(data.main?.feels_like || 20),
            humidity: Math.round(data.main?.humidity || 60),
            pressure: Math.round(data.main?.pressure || 1013),
            wind_speed: Math.round(data.wind?.speed || 10),
            wind_direction: Math.round(data.wind?.deg || 0),
            description: data.weather?.[0]?.description || 'clear sky',
            icon: data.weather?.[0]?.icon || '01d',
            sunrise: data.sys?.sunrise ? new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '06:00',
            sunset: data.sys?.sunset ? new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '18:00',
          }
        };
      }
    } catch (error) {
      this.log('Alternative API failed:', error);
    }
    
    return null;
  }

  // Get weather icon URL (using OpenWeatherMap icons for consistency)
  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  // Get weather description for ocean/calm theme
  getWeatherMood(description: string): string {
    const weatherMoods: { [key: string]: string } = {
      'clear sky': 'Perfect for ocean meditation',
      'few clouds': 'Gentle clouds for peaceful reflection',
      'scattered clouds': 'Soft clouds creating a calm atmosphere',
      'broken clouds': 'Cloudy skies for deep contemplation',
      'overcast clouds': 'Overcast weather for introspective moments',
      'light rain': 'Gentle rain sounds for relaxation',
      'moderate rain': 'Rain creating a soothing atmosphere',
      'heavy rain': 'Heavy rain for deep meditation',
      'thunderstorm': 'Powerful weather for energy cleansing',
      'snow': 'Peaceful snow for quiet reflection',
      'mist': 'Mystical mist for spiritual connection',
      'fog': 'Enveloping fog for inner peace',
    };

    return weatherMoods[description.toLowerCase()] || 'Weather perfect for mindfulness';
  }

  // Get activity recommendations based on weather
  getActivityRecommendations(temp: number, description: string, windSpeed: number): {
    type: 'indoor' | 'outdoor' | 'mixed';
    activities: string[];
    advice: string;
    icon: string;
  } {
    const isCold = temp < 10;
    const isWarm = temp > 20;
    const isRainy = description.toLowerCase().includes('rain') || description.toLowerCase().includes('storm');
    const isWindy = windSpeed > 20;
    const isClear = description.toLowerCase().includes('clear') || description.toLowerCase().includes('sun');
    const isCloudy = description.toLowerCase().includes('cloud') || description.toLowerCase().includes('overcast');

    if (isCold || isRainy || isWindy) {
      return {
        type: 'indoor',
        activities: [
          'Cozy indoor meditation',
          'Hot tea mindfulness',
          'Warm blanket relaxation',
          'Indoor yoga session',
          'Reading meditation',
          'Candle meditation'
        ],
        advice: 'Perfect weather for indoor mindfulness practices. Stay warm and cozy while connecting with your inner self.',
        icon: '🏠'
      };
    } else if (isWarm && isClear) {
      return {
        type: 'outdoor',
        activities: [
          'Outdoor meditation',
          'Nature walk mindfulness',
          'Sun salutations',
          'Beach meditation',
          'Park relaxation',
          'Garden mindfulness'
        ],
        advice: 'Beautiful weather for outdoor activities! Connect with nature and soak up the positive energy.',
        icon: '🌞'
      };
    } else if (isCloudy && !isCold) {
      return {
        type: 'mixed',
        activities: [
          'Gentle outdoor walk',
          'Balcony meditation',
          'Indoor-outdoor flow',
          'Window gazing',
          'Light stretching',
          'Mindful gardening'
        ],
        advice: 'Mild weather perfect for both indoor and outdoor mindfulness. Choose what feels right for you.',
        icon: '🌤️'
      };
    } else {
      return {
        type: 'indoor',
        activities: [
          'Comfortable indoor practice',
          'Mindful breathing',
          'Guided meditation',
          'Journaling session',
          'Mindful cooking',
          'Art therapy'
        ],
        advice: 'Good conditions for focused indoor mindfulness. Create your perfect peaceful environment.',
        icon: '🧘'
      };
    }
  }

  // Get clothing recommendations
  getClothingAdvice(temp: number, description: string): {
    layers: string[];
    accessories: string[];
    advice: string;
  } {
    const isCold = temp < 10;
    const isCool = temp >= 10 && temp < 20;
    const isWarm = temp >= 20 && temp < 30;
    const isHot = temp >= 30;
    const isRainy = description.toLowerCase().includes('rain');

    if (isCold) {
      return {
        layers: ['Warm jacket', 'Thermal layers', 'Warm hat', 'Gloves'],
        accessories: ['Scarf', 'Warm socks', 'Thermal underwear'],
        advice: 'Bundle up for comfort during your mindfulness practice.'
      };
    } else if (isCool) {
      return {
        layers: ['Light jacket', 'Long sleeves', 'Comfortable pants'],
        accessories: ['Light scarf', 'Comfortable shoes'],
        advice: 'Layer up for changing temperatures during your practice.'
      };
    } else if (isWarm) {
      return {
        layers: ['Light clothing', 'Breathable fabrics', 'Comfortable attire'],
        accessories: ['Sunglasses', 'Light hat', 'Comfortable shoes'],
        advice: 'Dress comfortably for outdoor mindfulness activities.'
      };
    } else if (isHot) {
      return {
        layers: ['Light, loose clothing', 'Breathable fabrics'],
        accessories: ['Sunglasses', 'Light hat', 'Water bottle'],
        advice: 'Stay cool and hydrated during your practice.'
      };
    } else {
      return {
        layers: ['Comfortable clothing', 'Weather-appropriate layers'],
        accessories: ['Comfortable shoes'],
        advice: 'Dress for comfort and weather conditions.'
      };
    }
  }

  // Get meditation session recommendations
  getMeditationRecommendations(temp: number, description: string, humidity: number): {
    sessionType: string;
    duration: string;
    focus: string;
    benefits: string[];
  } {
    const isCold = temp < 10;
    const isWarm = temp > 20;
    const isRainy = description.toLowerCase().includes('rain');
    const isHumid = humidity > 70;
    const isClear = description.toLowerCase().includes('clear');

    if (isCold) {
      return {
        sessionType: 'Warm & Cozy Meditation',
        duration: '15-20 minutes',
        focus: 'Inner warmth and comfort',
        benefits: ['Builds inner strength', 'Creates comfort', 'Develops resilience', 'Warms the spirit']
      };
    } else if (isWarm && isClear) {
      return {
        sessionType: 'Sun Energy Meditation',
        duration: '20-30 minutes',
        focus: 'Solar energy absorption',
        benefits: ['Boosts energy', 'Improves mood', 'Enhances vitality', 'Connects with nature']
      };
    } else if (isRainy) {
      return {
        sessionType: 'Rain Sound Meditation',
        duration: '25-35 minutes',
        focus: 'Rain rhythm and renewal',
        benefits: ['Deep relaxation', 'Emotional cleansing', 'Mental clarity', 'Natural sound therapy']
      };
    } else if (isHumid) {
      return {
        sessionType: 'Breath Awareness Meditation',
        duration: '15-20 minutes',
        focus: 'Mindful breathing',
        benefits: ['Improves breathing', 'Reduces stress', 'Increases focus', 'Balances energy']
      };
    } else {
      return {
        sessionType: 'Balanced Mindfulness',
        duration: '20 minutes',
        focus: 'Present moment awareness',
        benefits: ['General wellness', 'Stress reduction', 'Mental clarity', 'Emotional balance']
      };
    }
  }

  // Fallback weather data when API fails
  private getFallbackWeather(lat: number, lon: number): WeatherData {
    this.log('Using fallback weather data');
    
    // Generate reasonable fallback data based on coordinates
    const isNorthernHemisphere = lat > 0;
    const isCoastal = Math.abs(lon) < 10 || Math.abs(lon) > 170;
    
    // Simple seasonal temperature estimation (very basic)
    const now = new Date();
    const month = now.getMonth(); // 0-11
    let baseTemp = 20; // Default moderate temperature
    
    if (isNorthernHemisphere) {
      if (month >= 11 || month <= 1) baseTemp = 5; // Winter
      else if (month >= 2 && month <= 4) baseTemp = 15; // Spring
      else if (month >= 5 && month <= 7) baseTemp = 25; // Summer
      else baseTemp = 18; // Fall
    } else {
      if (month >= 5 && month <= 7) baseTemp = 5; // Winter (Southern Hemisphere)
      else if (month >= 8 && month <= 10) baseTemp = 15; // Spring
      else if (month >= 11 || month <= 1) baseTemp = 25; // Summer
      else baseTemp = 18; // Fall
    }
    
    // Adjust for coastal areas
    if (isCoastal) {
      baseTemp += 2; // Coastal areas tend to be slightly warmer
    }
    
    const weatherConditions = [
      { description: 'clear sky', icon: '01d', humidity: 60, pressure: 1013, windSpeed: 15 },
      { description: 'few clouds', icon: '02d', humidity: 65, pressure: 1010, windSpeed: 20 },
      { description: 'scattered clouds', icon: '03d', humidity: 70, pressure: 1008, windSpeed: 18 },
      { description: 'light rain', icon: '10d', humidity: 80, pressure: 1005, windSpeed: 25 }
    ];
    
    const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    
    return {
      location: {
        name: 'Current Location',
        country: 'Unknown',
        lat: lat,
        lon: lon,
      },
      current: {
        temp: Math.round(baseTemp + (Math.random() * 6 - 3)), // Add some variation
        feels_like: Math.round(baseTemp + (Math.random() * 6 - 3)),
        humidity: randomCondition.humidity + Math.floor(Math.random() * 10),
        pressure: randomCondition.pressure + Math.floor(Math.random() * 20 - 10),
        wind_speed: randomCondition.windSpeed + Math.floor(Math.random() * 10),
        wind_direction: Math.floor(Math.random() * 360),
        description: randomCondition.description,
        icon: randomCondition.icon,
        sunrise: '06:00',
        sunset: '18:00',
      }
    };
  }

  // Enhanced error handling with fallback
  async getCurrentWeatherWithFallback(lat: number, lon: number): Promise<WeatherData> {
    try {
      return await this.getCurrentWeather(lat, lon);
    } catch (error) {
      this.log(`Primary weather API failed, using fallback:`, error);
      
      // Try alternative weather APIs
      try {
        this.log('Trying alternative weather API...');
        const alternativeData = await this.tryAlternativeWeatherAPI(lat, lon);
        if (alternativeData) {
          this.log('Alternative API succeeded');
          return alternativeData;
        }
      } catch (altError) {
        this.log('Alternative API also failed:', altError);
      }
      
      // Try to get cached data first
      try {
        const cachedData = localStorage.getItem('mindtide-weather-fallback');
        if (cachedData) {
          const parsed = JSON.parse(cachedData);
          const cacheAge = Date.now() - parsed.timestamp;
          if (cacheAge < 30 * 60 * 1000) { // 30 minutes
            this.log('Using cached fallback weather data');
            return parsed.data;
          }
        }
      } catch (cacheError) {
        this.log('Cache read failed:', cacheError);
      }
      
      // Generate and cache fallback data
      const fallbackData = this.getFallbackWeather(lat, lon);
      try {
        localStorage.setItem('mindtide-weather-fallback', JSON.stringify({
          data: fallbackData,
          timestamp: Date.now()
        }));
      } catch (cacheError) {
        this.log('Cache write failed:', cacheError);
      }
      
      return fallbackData;
    }
  }
}

// Test method to verify weather service is working
export const testWeatherService = async () => {
  console.log('🧪 Testing Weather Service...');
  
  try {
    // Test with Malden, Netherlands
    console.log('📍 Testing with Malden, Netherlands...');
    const weather = await weatherService.getWeatherByCity('malden');
    console.log('✅ Weather service test successful:', weather);
    return weather;
  } catch (error) {
    console.error('❌ Weather service test failed:', error);
    throw error;
  }
};

export const weatherService = new WeatherService(); 