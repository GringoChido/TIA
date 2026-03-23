export const fontFamilies = {
  display: 'BebasNeue_400Regular',
  label: 'BarlowCondensed_700Bold',
  labelHeavy: 'BarlowCondensed_900Black',
  body: 'Barlow_400Regular',
} as const;

export const fontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  '5xl': 40,
  '6xl': 48,
  '7xl': 64,
  '8xl': 84,
} as const;

export type FontVariant = 'display' | 'label' | 'labelHeavy' | 'body';
