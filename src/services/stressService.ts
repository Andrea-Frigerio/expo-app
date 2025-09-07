export interface StressStats {
  today: number | null;
  weeklyAvg: number | null;
  history: Array<{
    date: string;
    stress: number;
  }>;
}

export interface MoodLog {
  id: string;
  date: string;
  mood: number;
  stressLevel?: number;
  note?: string;
  background?: string;
  sessionDuration?: number;
  timestamp: Date;
}

class StressService {
  private readonly STORAGE_KEY = 'mindtide-mood-logs';

  // Auto-calculate stress level based on mood if not provided
  calculateStressFromMood(mood: number): number {
    const stressMap: { [key: number]: number } = {
      1: 8, // sad → 8
      2: 5, // neutral → 5
      3: 3, // calm → 3
      4: 2, // happy → 2
      5: 1, // bliss → 1
    };
    return stressMap[mood] || 5;
  }

  // Get all mood logs from localStorage
  private getMoodLogs(): MoodLog[] {
    try {
      const savedLogs = localStorage.getItem(this.STORAGE_KEY);
      if (savedLogs) {
        return JSON.parse(savedLogs).map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp)
        }));
      }
    } catch (error) {
      console.error('Error reading mood logs:', error);
    }
    return [];
  }

  // Get today's stress level
  getTodayStress(): number | null {
    const today = new Date().toISOString().split('T')[0];
    const logs = this.getMoodLogs();
    const todayLog = logs.find(log => log.date === today);
    
    if (todayLog?.stressLevel !== undefined) {
      return todayLog.stressLevel;
    }
    
    // If no stress level, calculate from mood
    if (todayLog?.mood) {
      return this.calculateStressFromMood(todayLog.mood);
    }
    
    return null;
  }

  // Get weekly average stress
  getWeeklyStressAvg(): number | null {
    const logs = this.getMoodLogs();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weeklyLogs = logs.filter(log => 
      new Date(log.timestamp) >= oneWeekAgo
    );
    
    if (weeklyLogs.length === 0) return null;
    
    const totalStress = weeklyLogs.reduce((sum, log) => {
      const stressLevel = log.stressLevel ?? this.calculateStressFromMood(log.mood);
      return sum + stressLevel;
    }, 0);
    
    return Math.round((totalStress / weeklyLogs.length) * 10) / 10;
  }

  // Get stress history for the last 7 days
  getStressHistory(): Array<{ date: string; stress: number }> {
    const logs = this.getMoodLogs();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weeklyLogs = logs.filter(log => 
      new Date(log.timestamp) >= oneWeekAgo
    );
    
    // Group by date and calculate average stress per day
    const dailyStress: { [date: string]: number[] } = {};
    
    weeklyLogs.forEach(log => {
      if (!dailyStress[log.date]) {
        dailyStress[log.date] = [];
      }
      const stressLevel = log.stressLevel ?? this.calculateStressFromMood(log.mood);
      dailyStress[log.date].push(stressLevel);
    });
    
    // Calculate average per day and sort by date
    return Object.entries(dailyStress)
      .map(([date, stressLevels]) => ({
        date,
        stress: Math.round((stressLevels.reduce((a, b) => a + b, 0) / stressLevels.length) * 10) / 10
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  // Get comprehensive stress statistics
  getStressStats(): StressStats {
    return {
      today: this.getTodayStress(),
      weeklyAvg: this.getWeeklyStressAvg(),
      history: this.getStressHistory()
    };
  }

  // Get stress level description
  getStressDescription(stressLevel: number): string {
    if (stressLevel <= 2) return 'Very Low';
    if (stressLevel <= 4) return 'Low';
    if (stressLevel <= 6) return 'Moderate';
    if (stressLevel <= 8) return 'High';
    return 'Very High';
  }

  // Get stress trend (improving, stable, worsening)
  getStressTrend(): 'improving' | 'stable' | 'worsening' | null {
    const history = this.getStressHistory();
    if (history.length < 2) return null;
    
    const recent = history.slice(-3); // Last 3 days
    const older = history.slice(-6, -3); // 3 days before that
    
    if (recent.length === 0 || older.length === 0) return null;
    
    const recentAvg = recent.reduce((sum, day) => sum + day.stress, 0) / recent.length;
    const olderAvg = older.reduce((sum, day) => sum + day.stress, 0) / older.length;
    
    const difference = recentAvg - olderAvg;
    
    if (difference < -1) return 'improving';
    if (difference > 1) return 'worsening';
    return 'stable';
  }

  // Get mood vs stress insights
  getMoodStressInsights(): string[] {
    const logs = this.getMoodLogs();
    const weeklyLogs = logs.filter(log => {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return new Date(log.timestamp) >= oneWeekAgo;
    });
    
    const insights: string[] = [];
    
    // Find most common mood when stress is low
    const lowStressLogs = weeklyLogs.filter(log => {
      const stress = log.stressLevel ?? this.calculateStressFromMood(log.mood);
      return stress <= 3;
    });
    
    if (lowStressLogs.length > 0) {
      const moodCounts: { [mood: number]: number } = {};
      lowStressLogs.forEach(log => {
        moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
      });
      
      const mostCommonMood = Object.entries(moodCounts)
        .sort(([,a], [,b]) => b - a)[0];
      
      if (mostCommonMood) {
        const moodNames = ['Sad', 'Neutral', 'Calm', 'Happy', 'Bliss'];
        insights.push(`Your stress is lower when you log '${moodNames[mostCommonMood[0] - 1]}' moods`);
      }
    }
    
    // Find stress patterns
    const highStressDays = weeklyLogs.filter(log => {
      const stress = log.stressLevel ?? this.calculateStressFromMood(log.mood);
      return stress >= 7;
    }).length;
    
    if (highStressDays > 0) {
      insights.push(`You've had ${highStressDays} high-stress days this week`);
    }
    
    return insights;
  }
}

export const stressService = new StressService();

