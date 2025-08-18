"use client";
import React from "react";
import { getMindfulMoment } from "@/utils/getRandomMindfulMoment";
import { RefreshCcw, Waves } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/contexts/ThemeContext";
import { Card, CardContent } from "@/components/ui/card";

export default function MindfulMomentCard() {
  const [text, setText] = React.useState<string>("");
  const { theme } = useTheme();

  React.useEffect(() => {
    setText(getMindfulMoment());
  }, []);

  const shuffle = () => setText(getMindfulMoment());

  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform`}>
      <CardContent className="p-8 text-center">
        <Waves className={`w-12 h-12 mx-auto mb-4 ${theme === 'dark' ? 'text-[#9570DD]' : 'text-cyan-400'} animate-pulse`} />
        <h3 className={`text-xl font-semibold ${theme === 'dark' ? 'text-[#9570DD]' : 'text-cyan-400'} mb-2`}>
          Today's Mindful Moment
        </h3>
        <p className={`text-lg ${theme === 'dark' ? 'text-black' : 'text-white'} italic max-w-2xl mx-auto`}>
          {text}
        </p>
        <Badge
          variant="secondary"
          onClick={shuffle}
          className={`text-xs px-2 py-1 transition-all duration-200 cursor-pointer mt-6 ${
            theme === 'dark' 
              ? 'bg-cyan-400/20 text-black hover:bg-cyan-400 hover:text-black' 
              : 'bg-purple-500/20 text-white hover:bg-purple-500 hover:text-white'
          }`}
        >
          <RefreshCcw className="h-4 w-4 mr-2" />
          Shuffle
        </Badge>
      </CardContent>
    </Card>
  );
}
