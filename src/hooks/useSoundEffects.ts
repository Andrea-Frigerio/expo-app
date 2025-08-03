import { useCallback } from 'react';

export const useSoundEffects = () => {
  const playEffect = useCallback((effect: string) => {
    // Placeholder for sound effects
    console.log(`Playing sound effect: ${effect}`);
  }, []);

  return { playEffect };
}; 