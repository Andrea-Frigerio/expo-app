import React, { useEffect, useState } from 'react';
import { useWeather } from '../hooks/useWeather';
import { weatherService } from '../services/weatherService';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Home, 
  Sun, 
  Cloud, 
  Umbrella, 
  Snowflake, 
  Activity, 
  Thermometer, 
  Wind, 
  Droplets,
  X,
  Bell,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WeatherNotificationProps {
  className?: string;
  showNotifications?: boolean;
  onDismiss?: () => void;
}

export const WeatherNotifications: React.FC<WeatherNotificationProps> = ({
  className = '',
  showNotifications = true,
  onDismiss
}) => {
  const { weather, isLoading } = useWeather();
  const [dismissedNotifications, setDismissedNotifications] = useState<string[]>([]);

  const dismissNotification = (id: string) => {
    setDismissedNotifications(prev => [...prev, id]);
    onDismiss?.();
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'indoor': return <Home className="w-4 h-4" />;
      case 'outdoor': return <Sun className="w-4 h-4" />;
      case 'rain': return <Umbrella className="w-4 h-4" />;
      case 'cold': return <Snowflake className="w-4 h-4" />;
      case 'wind': return <Wind className="w-4 h-4" />;
      case 'hot': return <Thermometer className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'indoor': return 'from-blue-500/20 to-purple-500/20 border-blue-500/30';
      case 'outdoor': return 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30';
      case 'rain': return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30';
      case 'cold': return 'from-gray-500/20 to-slate-500/20 border-gray-500/30';
      case 'wind': return 'from-teal-500/20 to-cyan-500/20 border-teal-500/30';
      case 'hot': return 'from-red-500/20 to-orange-500/20 border-red-500/30';
      default: return 'from-purple-500/20 to-pink-500/20 border-purple-500/30';
    }
  };

  const generateNotifications = () => {
    if (!weather) return [];

    const notifications = [];
    const temp = weather.current.temp;
    const description = weather.current.description.toLowerCase();
    const windSpeed = weather.current.wind_speed;
    const humidity = weather.current.humidity;

    // Cold weather notification
    if (temp < 10) {
      notifications.push({
        id: 'cold-weather',
        type: 'cold',
        title: 'Bundle Up!',
        message: 'It\'s chilly outside. Perfect for cozy indoor mindfulness practices.',
        action: 'Stay warm and comfortable',
        icon: '❄️'
      });
    }

    // Rainy weather notification
    if (description.includes('rain') || description.includes('storm')) {
      notifications.push({
        id: 'rainy-weather',
        type: 'rain',
        title: 'Rainy Day Vibes',
        message: 'Perfect weather for rain sound meditation and indoor relaxation.',
        action: 'Embrace the rain sounds',
        icon: '🌧️'
      });
    }

    // Windy weather notification
    if (windSpeed > 20) {
      notifications.push({
        id: 'windy-weather',
        type: 'wind',
        title: 'Windy Conditions',
        message: 'Strong winds today. Great for energy clearing meditation indoors.',
        action: 'Use wind energy for cleansing',
        icon: '💨'
      });
    }

    // Hot weather notification
    if (temp > 30) {
      notifications.push({
        id: 'hot-weather',
        type: 'hot',
        title: 'Stay Cool',
        message: 'It\'s hot outside. Stay hydrated and practice in a cool environment.',
        action: 'Stay hydrated and cool',
        icon: '🌡️'
      });
    }

    // Perfect outdoor weather
    if (temp >= 15 && temp <= 25 && description.includes('clear')) {
      notifications.push({
        id: 'perfect-outdoor',
        type: 'outdoor',
        title: 'Perfect Outdoor Weather!',
        message: 'Beautiful conditions for outdoor meditation and nature connection.',
        action: 'Go outside and connect',
        icon: '☀️'
      });
    }

    // High humidity notification
    if (humidity > 80) {
      notifications.push({
        id: 'high-humidity',
        type: 'indoor',
        title: 'High Humidity',
        message: 'Humid conditions. Focus on breath awareness and indoor practices.',
        action: 'Practice breath awareness',
        icon: '💧'
      });
    }

    return notifications;
  };

  const notifications = generateNotifications();
  const activeNotifications = notifications.filter(
    notification => !dismissedNotifications.includes(notification.id)
  );

  if (!showNotifications || isLoading || activeNotifications.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <AnimatePresence>
        {activeNotifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className={`bg-gradient-to-r ${getNotificationColor(notification.type)} backdrop-blur-md border`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{notification.icon}</span>
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white font-medium text-sm">
                          {notification.title}
                        </h4>
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-white/20 text-white/80 border-white/20"
                        >
                          Weather Alert
                        </Badge>
                      </div>
                      <p className="text-white/80 text-xs mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-400" />
                        <span className="text-white/70 text-xs font-medium">
                          {notification.action}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => dismissNotification(notification.id)}
                    className="text-white/60 hover:text-white hover:bg-white/10 p-1 h-6 w-6"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// Quick weather status component for dashboard
export const WeatherStatus: React.FC = () => {
  const { weather, isLoading } = useWeather();

  if (isLoading || !weather) return null;

  const temp = weather.current.temp;
  const description = weather.current.description.toLowerCase();
  
  const getStatusColor = () => {
    if (temp < 10) return 'text-blue-200 bg-blue-500/20';
    if (temp > 30) return 'text-red-200 bg-red-500/20';
    if (description.includes('rain')) return 'text-blue-200 bg-blue-500/20';
    if (description.includes('clear')) return 'text-yellow-200 bg-yellow-500/20';
    return 'text-white/80 bg-white/10';
  };

  const getStatusIcon = () => {
    if (temp < 10) return <Snowflake className="w-4 h-4" />;
    if (temp > 30) return <Thermometer className="w-4 h-4" />;
    if (description.includes('rain')) return <Umbrella className="w-4 h-4" />;
    if (description.includes('clear')) return <Sun className="w-4 h-4" />;
    return <Cloud className="w-4 h-4" />;
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${getStatusColor()} border border-white/20`}>
      {getStatusIcon()}
      <span className="text-sm font-medium">
        {weather.current.temp}°C • {weather.current.description}
      </span>
    </div>
  );
}; 