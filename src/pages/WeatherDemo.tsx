import React, { useState } from 'react';
import { WeatherWidget } from '../components/WeatherWidget';
import { WeatherNotifications, WeatherStatus } from '../components/WeatherNotifications';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Cloud, Sun, CloudRain, CloudLightning, Snowflake, Wind, Bell, Activity, X, Volume2, VolumeX, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

const WeatherDemo: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  const handleClose = () => {
    navigate('/');
  };

  const handleSoundToggle = () => {
    setIsSoundEnabled(!isSoundEnabled);
  };

  return (
    <div className="min-h-screen relative">
      {/* Ocean Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 animate-pulse"></div>
      
      {/* Header with Controls */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6 flex items-center justify-between">
        <Button
          onClick={handleClose}
          className="btn-journal group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                     <div className="relative flex items-center space-x-2">
             <X className="w-4 h-4 text-black" />
             <span className="font-semibold text-black">Close</span>
           </div>
          
          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
            <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          </div>
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button
            onClick={handleSoundToggle}
            className="btn-journal group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                       <div className="relative flex items-center space-x-2">
             {isSoundEnabled ? <Volume2 className="w-4 h-4 text-black" /> : <VolumeX className="w-4 h-4 text-black" />}
             <span className="font-semibold text-black">{isSoundEnabled ? 'Sound On' : 'Sound Off'}</span>
           </div>
            
            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
              <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
            </div>
          </Button>
          <Button
            onClick={toggleTheme}
            className="btn-journal group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                       <div className="relative flex items-center space-x-2">
             {theme === 'dark' ? <Sun className="w-4 h-4 text-black" /> : <Moon className="w-4 h-4 text-black" />}
             <span className="font-semibold text-black">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
           </div>
            
            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
              <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
            </div>
          </Button>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 pt-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              🌊 Weather & Mindfulness
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Connect with nature's rhythm through real-time weather data. 
              Each weather condition offers unique opportunities for meditation and reflection.
            </p>
          </div>

          {/* Weather Status */}
          <div className="mb-6 flex justify-center">
            <WeatherStatus />
          </div>

          {/* Weather Notifications */}
          <div className="mb-6">
            <WeatherNotifications />
          </div>

          {/* Weather Widget */}
          <div className="mb-8">
            <WeatherWidget showForecast={true} />
          </div>

          {/* Weather Mood Guide */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Sun className="w-5 h-5" />
                  Clear Skies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 text-sm mb-3">
                  Perfect conditions for outdoor meditation and sun salutations.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-200">
                    Morning meditation
                  </Badge>
                  <Badge variant="secondary" className="bg-orange-500/20 text-orange-200">
                    Energy cleansing
                  </Badge>
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-200">
                    Vitamin D absorption
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CloudRain className="w-5 h-5" />
                  Rainy Weather
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 text-sm mb-3">
                  Gentle rain creates perfect ambient sounds for deep relaxation.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-200">
                    Sound meditation
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-500/20 text-purple-200">
                    Emotional release
                  </Badge>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-200">
                    Growth reflection
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Cloud className="w-5 h-5" />
                  Cloudy Skies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 text-sm mb-3">
                  Soft diffused light creates ideal conditions for introspection.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary" className="bg-gray-500/20 text-gray-200">
                    Contemplation
                  </Badge>
                  <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-200">
                    Shadow work
                  </Badge>
                  <Badge variant="secondary" className="bg-slate-500/20 text-slate-200">
                    Inner peace
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Wind className="w-5 h-5" />
                  Windy Conditions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 text-sm mb-3">
                  Wind energy can help clear mental blocks and bring fresh perspectives.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-200">
                    Energy clearing
                  </Badge>
                  <Badge variant="secondary" className="bg-teal-500/20 text-teal-200">
                    Mental clarity
                  </Badge>
                  <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-200">
                    Change acceptance
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

                     {/* Smart Features */}
           <div className="grid md:grid-cols-2 gap-6 mb-8">
             <Card className="bg-white/10 backdrop-blur-md border-white/20">
               <CardHeader>
                 <CardTitle className="text-white flex items-center gap-2">
                   <Bell className="w-5 h-5" />
                   Smart Notifications
                 </CardTitle>
               </CardHeader>
               <CardContent>
                 <p className="text-white/80 text-sm mb-3">
                   Get intelligent weather-based recommendations for your mindfulness practice.
                 </p>
                 <div className="space-y-2">
                   <Badge variant="secondary" className="bg-blue-500/20 text-blue-200">
                     Indoor/Outdoor suggestions
                   </Badge>
                   <Badge variant="secondary" className="bg-green-500/20 text-green-200">
                     Clothing recommendations
                   </Badge>
                   <Badge variant="secondary" className="bg-purple-500/20 text-purple-200">
                     Meditation session types
                   </Badge>
                 </div>
               </CardContent>
             </Card>

             <Card className="bg-white/10 backdrop-blur-md border-white/20">
               <CardHeader>
                 <CardTitle className="text-white flex items-center gap-2">
                   <Activity className="w-5 h-5" />
                   Activity Recommendations
                 </CardTitle>
               </CardHeader>
               <CardContent>
                 <p className="text-white/80 text-sm mb-3">
                   Weather-aware suggestions for optimal mindfulness experiences.
                 </p>
                 <div className="space-y-2">
                   <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-200">
                     Stay inside when cold/rainy
                   </Badge>
                   <Badge variant="secondary" className="bg-orange-500/20 text-orange-200">
                     Go outside when nice
                   </Badge>
                   <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-200">
                     Weather-appropriate activities
                   </Badge>
                 </div>
               </CardContent>
             </Card>
           </div>

           {/* Integration Tips */}
           <Card className="bg-white/10 backdrop-blur-md border-white/20">
             <CardHeader>
               <CardTitle className="text-white">🌊 Weather Integration Tips</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="grid md:grid-cols-2 gap-4">
                 <div>
                   <h4 className="text-white font-medium mb-2">Smart Features:</h4>
                   <ul className="text-white/80 text-sm space-y-1">
                     <li>• Weather notifications & alerts</li>
                     <li>• Indoor/outdoor recommendations</li>
                     <li>• Clothing advice for comfort</li>
                     <li>• Meditation session suggestions</li>
                     <li>• Activity recommendations</li>
                   </ul>
                 </div>
                 <div>
                   <h4 className="text-white font-medium mb-2">API Setup:</h4>
                   <ul className="text-white/80 text-sm space-y-1">
                     <li>• MET Norway API is completely free</li>
                     <li>• No API key required</li>
                     <li>• Unlimited calls per day</li>
                     <li>• Automatic location detection</li>
                   </ul>
                 </div>
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default WeatherDemo; 