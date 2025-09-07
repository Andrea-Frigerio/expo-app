import { useState, useEffect, useCallback } from 'react';
import { stressService, StressStats } from '@/services/stressService';

export const useStress = () => {
  const [stressStats, setStressStats] = useState<StressStats>({
    today: null,
    weeklyAvg: null,
    history: []
  });
  const [isLoading, setIsLoading] = useState(true);

  const refreshStressStats = useCallback(() => {
    setIsLoading(true);
    try {
      const stats = stressService.getStressStats();
      setStressStats(stats);
    } catch (error) {
      console.error('Error fetching stress stats:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    refreshStressStats();
  }, [refreshStressStats]);

  // Refresh when mood logs change (listen to storage events)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'mindtide-mood-logs') {
        refreshStressStats();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshStressStats]);

  // Manual refresh function
  const refetch = useCallback(() => {
    refreshStressStats();
  }, [refreshStressStats]);

  // Get stress level description
  const getStressDescription = useCallback((stressLevel: number) => {
    return stressService.getStressDescription(stressLevel);
  }, []);

  // Get stress trend
  const getStressTrend = useCallback(() => {
    return stressService.getStressTrend();
  }, []);

  // Get mood vs stress insights
  const getMoodStressInsights = useCallback(() => {
    return stressService.getMoodStressInsights();
  }, []);

  // Get stress trend icon and color
  const getStressTrendData = useCallback(() => {
    const trend = stressService.getStressTrend();
    if (!trend) return { icon: '→', color: 'text-gray-500', text: 'No trend data' };
    
    switch (trend) {
      case 'improving':
        return { icon: '↘️', color: 'text-green-500', text: 'Improving' };
      case 'worsening':
        return { icon: '↗️', color: 'text-red-500', text: 'Worsening' };
      case 'stable':
        return { icon: '→', color: 'text-blue-500', text: 'Stable' };
      default:
        return { icon: '→', color: 'text-gray-500', text: 'No trend data' };
    }
  }, []);

  return {
    stressStats,
    isLoading,
    refetch,
    getStressDescription,
    getStressTrend,
    getMoodStressInsights,
    getStressTrendData
  };
};

