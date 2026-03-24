export const colors = {
  cobalt: '#1B5C9E',
  tomato: '#E8421A',
  marigold: '#E8C030',
  cream: '#F2ECD8',
  ink: '#1A1008',
  white: '#FFFFFF',
  sage: '#4A7C59',
  dust: '#C4A882',
  dusk: '#8B3A6B',
  sand: '#E8D5B0',
  night: '#0D0A05',
} as const;

export type ColorName = keyof typeof colors;
