// Button variant utility for consistent styling across the application
export type ButtonVariant = 'tide' | 'wave' | 'ocean';

// Predefined button variants for consistent styling
export const BUTTON_VARIANTS: ButtonVariant[] = ['tide', 'wave', 'ocean'];

// Get a random button variant
export const getRandomButtonVariant = (): ButtonVariant => {
  const randomIndex = Math.floor(Math.random() * BUTTON_VARIANTS.length);
  return BUTTON_VARIANTS[randomIndex];
};

// Get a deterministic button variant based on a seed (useful for consistent styling)
export const getButtonVariantFromSeed = (seed: string | number): ButtonVariant => {
  const hash = typeof seed === 'string' 
    ? seed.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
    : seed;
  const index = Math.abs(hash) % BUTTON_VARIANTS.length;
  return BUTTON_VARIANTS[index];
};

// Get button variant based on button purpose/context
export const getButtonVariantByPurpose = (purpose: string): ButtonVariant => {
  const purposeMap: { [key: string]: ButtonVariant } = {
    // Primary actions
    'primary': 'tide',
    'submit': 'tide',
    'save': 'tide',
    'confirm': 'tide',
    'start': 'tide',
    'play': 'tide',
    
    // Secondary actions
    'secondary': 'wave',
    'cancel': 'wave',
    'close': 'wave',
    'back': 'wave',
    'pause': 'wave',
    'stop': 'wave',
    
    // Tertiary actions
    'tertiary': 'ocean',
    'info': 'ocean',
    'help': 'ocean',
    'settings': 'ocean',
    'refresh': 'ocean',
    'restart': 'ocean',
    
    // Navigation
    'nav': 'wave',
    'menu': 'wave',
    'home': 'tide',
    'dashboard': 'tide',
    
    // Mood/Wellness
    'mood': 'wave',
    'meditation': 'tide',
    'breathing': 'ocean',
    'break': 'wave',
    'journal': 'ocean',
    
    // Default fallback
    'default': 'tide'
  };
  
  const normalizedPurpose = purpose.toLowerCase();
  return purposeMap[normalizedPurpose] || purposeMap['default'];
};

// Get button variant with fallback options
export const getButtonVariant = (
  purpose?: string, 
  seed?: string | number,
  fallback: ButtonVariant = 'tide'
): ButtonVariant => {
  if (purpose) {
    return getButtonVariantByPurpose(purpose);
  }
  
  if (seed !== undefined) {
    return getButtonVariantFromSeed(seed);
  }
  
  return fallback;
};

