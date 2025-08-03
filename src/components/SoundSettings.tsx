import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const SoundSettings: React.FC = () => {
  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center space-x-2">
          <Music className="w-5 h-5" />
          <span>Ocean Sounds</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-white/80 text-sm">Wave Sounds</span>
          <Button size="sm" variant="outline" className="border-white/20 text-white">
            <Volume2 className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/80 text-sm">Ambient Music</span>
          <Button size="sm" variant="outline" className="border-white/20 text-white">
            <VolumeX className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}; 