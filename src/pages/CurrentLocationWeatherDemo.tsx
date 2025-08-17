import React from 'react';
import { CurrentLocationWeatherCard } from '@/components/CurrentLocationWeatherCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, Globe, RefreshCw, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CurrentLocationWeatherDemo = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            onClick={() => navigate('/dashboard')}
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-2xl font-bold text-white">Current Location Weather Card Demo</h1>
        </div>

        {/* Feature Overview */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white/80">
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">📍 Current Location Only</h3>
                <ul className="text-sm space-y-1">
                  <li>• Browser geolocation required</li>
                  <li>• No city search or suggestions</li>
                  <li>• Reverse geocoding for city names</li>
                  <li>• Always shows actual detected location</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">🌤️ MET-NO Weather API</h3>
                <ul className="text-sm space-y-1">
                  <li>• Current temperature (°C)</li>
                  <li>• Weather description & icons</li>
                  <li>• Humidity percentage</li>
                  <li>• Wind speed (km/h)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">🔄 Auto-Refresh</h3>
                <ul className="text-sm space-y-1">
                  <li>• Refreshes on component mount</li>
                  <li>• Updates on dashboard return</li>
                  <li>• Fresh GPS location (maximumAge: 0)</li>
                  <li>• Manual refresh option</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">🎨 Styling & UX</h3>
                <ul className="text-sm space-y-1">
                  <li>• Matches other dashboard cards</li>
                  <li>• Fast loading states</li>
                  <li>• Last updated timestamp</li>
                  <li>• Graceful error handling</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weather Card Demo */}
        <div className="flex justify-center mb-6">
          <div className="w-full max-w-md">
            <CurrentLocationWeatherCard />
          </div>
        </div>

        {/* Technical Details */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Technical Implementation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-white/80">
            <div>
              <h4 className="font-semibold text-cyan-400 mb-2">GPS & Location</h4>
              <div className="text-sm space-y-1">
                <p>• <code className="bg-white/10 px-2 py-1 rounded">navigator.geolocation.getCurrentPosition()</code></p>
                <p>• <code className="bg-white/10 px-2 py-1 rounded">maximumAge: 0</code> for fresh location</p>
                <p>• <code className="bg-white/10 px-2 py-1 rounded">enableHighAccuracy: true</code></p>
                <p>• 10-second timeout with fallback</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-cyan-400 mb-2">Reverse Geocoding</h4>
              <div className="text-sm space-y-1">
                <p>• OpenStreetMap Nominatim API</p>
                <p>• Converts coordinates to city names</p>
                <p>• Fallback to county if city not available</p>
                <p>• No API key required</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-cyan-400 mb-2">Weather Data</h4>
              <div className="text-sm space-y-1">
                <p>• MET-NO Locationforecast 2.0 API</p>
                <p>• Free, no API key required</p>
                <p>• Real-time weather data</p>
                <p>• Weather code mapping to icons</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-cyan-400 mb-2">Auto-Refresh Triggers</h4>
              <div className="text-sm space-y-1">
                <p>• <code className="bg-white/10 px-2 py-1 rounded">useEffect</code> on mount</p>
                <p>• <code className="bg-white/10 px-2 py-1 rounded">visibilitychange</code> event</p>
                <p>• <code className="bg-white/10 px-2 py-1 rounded">focus</code> event</p>
                <p>• Manual refresh button</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Instructions */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white">How to Use</CardTitle>
          </CardHeader>
          <CardContent className="text-white/80 space-y-3">
            <div>
              <h4 className="font-semibold text-cyan-400">First Time Setup</h4>
              <p className="text-sm">Allow browser geolocation when prompted. The card will automatically fetch your current location and weather data.</p>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-400">Automatic Updates</h4>
              <p className="text-sm">Weather automatically refreshes when you return to the dashboard or focus the window. GPS location is always fresh.</p>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-400">Manual Refresh</h4>
              <p className="text-sm">Click the refresh button to manually update weather data. This will get fresh GPS location and weather information.</p>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-400">Error Handling</h4>
              <p className="text-sm">If location or weather fetch fails, the card shows helpful error messages with retry options.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CurrentLocationWeatherDemo;
