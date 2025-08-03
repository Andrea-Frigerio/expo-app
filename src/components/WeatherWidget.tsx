import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Cloud, Thermometer, Wind } from 'lucide-react';

interface WeatherWidgetProps {
  className?: string;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ className }) => {
  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Cloud className="w-8 h-8 text-cyan-400" />
            <div>
              <p className="text-white font-medium">Ocean Weather</p>
              <p className="text-white/70 text-sm">Calm seas</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white text-2xl font-bold">22°</p>
            <p className="text-white/70 text-xs">Perfect for sailing</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}; 