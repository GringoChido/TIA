export const fontFamilies = {
  display: 'NotoSerif_700Bold',
  displayHeavy: 'NotoSerif_900Black',
  displayItalic: 'NotoSerif_900Black_Italic',
  label: 'Epilogue_700Bold',
  labelHeavy: 'Epilogue_900Black',
  body: 'Epilogue_400Regular',
  bodyItalic: 'Epilogue_400Regular_Italic',
  wordmark: 'BebasNeue_400Regular',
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

export type FontVariant = keyof typeof fontFamilies;
