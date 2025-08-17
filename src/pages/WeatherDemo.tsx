import React from 'react';
import { EnhancedWeatherCard } from '@/components/EnhancedWeatherCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WeatherDemo = () => {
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
          <h1 className="text-2xl font-bold text-white">Enhanced Weather Card Demo</h1>
        </div>

        {/* Feature Overview */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white/80">
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">🔍 Integrated Search UI</h3>
                <ul className="text-sm space-y-1">
                  <li>• Search toggle transforms the entire card</li>
                  <li>• City suggestions render inside the card</li>
                  <li>• Popular cities for quick selection</li>
                  <li>• Smooth animations between modes</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">🔄 Automatic Weather Refresh</h3>
                <ul className="text-sm space-y-1">
                  <li>• Refreshes on dashboard return</li>
                  <li>• Updates on window focus</li>
                  <li>• Fresh GPS for current location</li>
                  <li>• Manual refresh with GPS update</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weather Card Demo */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <EnhancedWeatherCard />
          </div>
        </div>

        {/* Usage Instructions */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mt-6">
          <CardHeader>
            <CardTitle className="text-white">How to Use</CardTitle>
          </CardHeader>
          <CardContent className="text-white/80 space-y-3">
            <div>
              <h4 className="font-semibold text-cyan-400">Search Mode</h4>
              <p className="text-sm">Click the search icon to transform the card into a city search interface. Type to see suggestions and select cities.</p>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-400">Weather Mode</h4>
              <p className="text-sm">View current weather, location info, and weather mood. Use refresh buttons to update data.</p>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-400">Auto-Refresh</h4>
              <p className="text-sm">Weather automatically refreshes when you return to the dashboard or focus the window. GPS location is updated for current location.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WeatherDemo; 